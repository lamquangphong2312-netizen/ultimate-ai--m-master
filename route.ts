import { NextRequest, NextResponse } from "next/server";
import { askAI, chatMessageSchema } from "@/lib/ai";
import { z } from "zod";
export const runtime = "nodejs";
const schema = z.object({ messages: z.array(chatMessageSchema).min(1).max(20), subject: z.string().max(80), mode: z.string().max(100) });
export async function POST(req: NextRequest) {
  try {
    const body = schema.parse(await req.json());
    const transcript = body.messages.map(m => `${m.role === "user" ? "Học sinh" : "Gia sư"}: ${m.content}`).join("\n\n");
    const answer = await askAI({
      system: `Bạn là AI Tutor chuyên ${body.subject} theo chương trình THPT Việt Nam. Phong cách: ${body.mode}. Hãy phát hiện kiến thức nền học sinh có thể đang thiếu, giải thích đúng trình độ, chia bước rõ ràng, dùng ví dụ phù hợp. Nếu chế độ yêu cầu gợi ý, không tiết lộ ngay đáp án cuối. Không bịa dữ kiện; hỏi lại nếu đề thiếu.`,
      user: transcript
    });
    return NextResponse.json({ answer });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Dữ liệu không hợp lệ." }, { status: 400 });
  }
}