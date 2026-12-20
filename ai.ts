import { z } from "zod";

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(12000)
});
export async function askAI(input: { system: string; user: string; imageDataUrl?: string; pdfDataUrl?: string }) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("Chưa cấu hình OPENAI_API_KEY. Hãy tạo .env.local từ .env.example và thêm API key ở server.");
  const content: Array<Record<string, unknown>> = [{ type: "input_text", text: input.user }];
  if (input.imageDataUrl) content.push({ type: "input_image", image_url: input.imageDataUrl, detail: "high" });
  if (input.pdfDataUrl) content.push({ type: "input_file", filename: "exam.pdf", file_data: input.pdfDataUrl });
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [{ role: "system", content: [{ type: "input_text", text: input.system }] }, { role: "user", content }],
      max_output_tokens: 5000
    }),
    signal: AbortSignal.timeout(120000)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message || `AI provider trả về HTTP ${response.status}.`);
  const output = (data.output || []).flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || []).filter((part: { type?: string }) => part.type === "output_text").map((part: { text?: string }) => part.text || "").join("\n");
  if (!output) throw new Error("AI không trả về nội dung có thể đọc. Hãy thử ảnh rõ hơn hoặc tài liệu khác.");
  return output;
}
export function validateUpload(file: File) {
  const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
  if (!allowed.includes(file.type)) throw new Error("Định dạng không hỗ trợ. Hãy dùng JPG, PNG, WEBP, PDF hoặc DOCX.");
  if (file.size > 15 * 1024 * 1024) throw new Error("Tệp vượt quá giới hạn 15 MB.");
}
