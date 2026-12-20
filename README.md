# ULTIMATE AI EXAM MASTER

Bản MVP giao diện ôn tập THPT xây dựng bằng Next.js 14, React và TypeScript.

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Triển khai Netlify

1. Đẩy toàn bộ nội dung thư mục này lên một GitHub repository.
2. Trong Netlify chọn Add new project → Import an existing project → GitHub.
3. Chọn repository. Build command: `npm run build`.
4. Netlify tự nhận cấu hình từ `netlify.toml` và plugin Next.js.

## Phạm vi hiện tại

Đã có giao diện dashboard, môn học, chế độ học, theo dõi mục tiêu và khung trợ lý. Dữ liệu tiến độ hiện lưu trong trạng thái phiên trình duyệt, chưa có tài khoản hay đồng bộ cơ sở dữ liệu. Trợ lý AI, OCR/đọc ảnh-PDF-DOCX, ngân hàng đề và phân tích lỗi bằng AI chưa được kết nối. Muốn bật các chức năng đó cần bổ sung backend, dịch vụ AI, xác thực và cơ sở dữ liệu; không đưa API key bí mật vào mã frontend.
