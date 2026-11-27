# RoséWedding — Nền Tảng Tạo Thiệp Cưới Online & Website Cưới

Ứng dụng React + Vite + TypeScript + Tailwind CSS sử dụng `HashRouter` (tương thích hoàn toàn với GitHub Pages) và backend Supabase (Auth, PostgreSQL, Storage).

## 1. Chạy dự án ở môi trường Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

> Nếu chưa cấu hình `.env.local`, ứng dụng vẫn hoạt động đầy đủ ở chế độ **Demo LocalStorage** với 8 mẫu thiệp (VIP/Free) và 6 cặp đôi mẫu.

## 2. Cấu hình Supabase (Auth, Database & Storage)

1. Tạo project mới trên [Supabase](https://supabase.com/).
2. Vào **SQL Editor**, copy toàn bộ đoạn SQL trong mục 6 của `SPEC.md` và bấm **Run** để khởi tạo 6 bảng (`profiles`, `templates`, `weddings`, `guests`, `wishes`, `contact_messages`) cùng các policy RLS.
3. Vào **Storage** -> Tạo bucket mới tên **`wedding-media`** và bật chế độ **Public bucket** để lưu ảnh cưới, ảnh đại diện, ảnh QR ngân hàng.
4. Vào **Authentication -> Providers**: Bật **Email** (và **Google** nếu dùng Google OAuth; thêm URL GitHub Pages vào *Redirect URLs*).
5. Vào **Project Settings -> API**, lấy 2 giá trị:
   - **Project URL** -> `VITE_SUPABASE_URL`
   - **anon public key** -> `VITE_SUPABASE_ANON_KEY`

Điền vào file `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 3. Tự động Deploy lên GitHub Pages

Workflow đã được cấu hình sẵn tại `.github/workflows/deploy.yml`:

1. Đẩy mã nguồn lên nhánh `main` trên GitHub.
2. Vào repository trên GitHub -> **Settings -> Secrets and variables -> Actions** -> bấm **New repository secret** để thêm 2 biến:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Vào **Settings -> Pages** -> mục **Build and deployment / Source**, chọn **GitHub Actions**.
4. Mỗi lần `git push origin main` (hoặc chạy thủ công qua tab **Actions -> Deploy to GitHub Pages -> Run workflow**), GitHub Actions sẽ tự động build và deploy lên `https://<username>.github.io/<repo-name>/`.
