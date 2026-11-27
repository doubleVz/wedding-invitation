# ĐẶC TẢ DỰ ÁN (SPECIFICATION): NỀN TẢNG TẠO THIỆP CƯỚI ONLINE & WEBSITE CƯỚI

## 1. TỔNG QUAN DỰ ÁN (PROJECT OVERVIEW)
* **Tên dự án gợi ý:** **RoséWedding** (hoặc *Tình Hồng Wedding*)
* **Mục tiêu:** Xây dựng nền tảng web cho phép các cặp đôi tự thiết kế, tùy chỉnh và xuất bản **Thiệp cưới online / Website cưới cá nhân hóa** một cách nhanh chóng mà không cần kiến thức lập trình.
* **Tham chiếu nghiệp vụ & giao diện:**
  * Nền tảng tạo thiệp: Lấy cảm hứng từ `biihappy.com/iwedding` (kho giao diện chia Free/VIP, trình chỉnh sửa trực quan, quản lý khách mời, bảng giá so sánh).
  * Trang thiệp cưới công khai (Public Invitation): Lấy cảm hứng từ mẫu thực tế `quocvietnhuy.iwedding.info` (đầy đủ thông tin cô dâu chú rể, đếm ngược, câu chuyện tình yêu, sự kiện cưới, album ảnh, sổ lưu bút, hộp mừng cưới QR, nhạc nền).
* **Hạ tầng triển khai (Deployment & Backend):**
  * **Frontend:** Static Single Page Application (SPA) triển khai miễn phí trên **GitHub Pages (`https://<username>.github.io/<repo-name>/`)**.
  * **Backend / Database / Auth / Storage:** Sử dụng hoàn toàn **Supabase**.

---

## 2. ĐỊNH HƯỚNG THIẾT KẾ & GIAO DIỆN (UI/UX & DESIGN SYSTEM)
* **Phong cách chủ đạo:** Lãng mạn (Romantic), tinh tế, nhẹ nhàng, hiện đại và tối ưu trải nghiệm di động (**Mobile-First**).
* **Bảng màu (Color Palette - Tone Hồng Pastel & Vàng Ánh Kim):**
  * **Nền chính (Background Primary):** `#FFF9FA` (Trắng phớt hồng siêu nhẹ)
  * **Nền phụ / Card (Surface / Secondary):** `#FFF0F3` (Hồng phấn pastel) và `#FFFFFF`
  * **Màu nhấn chính (Primary Accent):** `#E11D48` / `#F43F5E` (Hồng cánh sen lãng mạn cho nút CTA chính)
  * **Màu nhấn phụ (Secondary Accent):** `#FBCFE8` (Hồng anh đào) và `#D97706` / `#F59E0B` (Vàng ánh kim cho huy hiệu VIP)
  * **Màu viền (Border):** `#FFE4E6`
  * **Màu chữ chính (Text Primary):** `#3F2E36` (Nâu trầm ấm áp, mềm mại hơn màu đen thuần)
  * **Màu chữ phụ (Text Secondary):** `#7A5C68`
* **Hệ thống Font chữ (Google Fonts hỗ trợ Tiếng Việt):**
  * **Tiêu đề / Tên Cô dâu & Chú rể:** `Playfair Display` hoặc `Cormorant Garamond` (Serif cổ điển, sang trọng).
  * **Nội dung / Giao diện điều khiển:** `Be Vietnam Pro` hoặc `Plus Jakarta Sans` (Sans-serif hiện đại, dễ đọc).
* **Hiệu ứng thị giác:**
  * Bo góc mềm mại (`rounded-2xl`), đổ bóng hồng nhẹ (`shadow-sm shadow-pink-200/50`).
  * Hiệu ứng cánh hoa đào / trái tim rơi nhẹ nhàng (CSS/Canvas particles) tại Hero Banner trang chủ và trang thiệp mời.

---

## 3. KIẾN TRÚC CÔNG NGHỆ & GIẢI PHÁP DEPLOY GITHUB PAGES
* **Frontend Stack:** React 18+ (Vite) + TypeScript + Tailwind CSS + Lucide React (Icons) + Framer Motion.
* **Xử lý Routing trên GitHub Pages (`*.github.io`):**
  * Vì GitHub Pages chỉ phục vụ file tĩnh và không hỗ trợ server-side rewrite mặc định, ứng dụng **bắt buộc dùng `HashRouter`** của `react-router-dom` (ví dụ: `/#/`, `/#/kho-giao-dien`, `/#/cap-doi-da-tao`, `/#/bang-gia`, `/#/dang-nhap`, `/#/thiep/quoc-viet-nhu-y`) để đảm bảo không bao giờ gặp lỗi `404 Not Found` khi tải lại trang (F5) hoặc chia sẻ link qua Zalo/Messenger.
  * Hỗ trợ truyền tên khách mời cá nhân hóa qua query parameter: `/#/thiep/quoc-viet-nhu-y?to=Anh+Minh+Hoàng`.
* **Supabase Services:**
  * `Supabase Auth`: Đăng nhập/Đăng ký qua Email & Password, Google OAuth.
  * `Supabase Database (PostgreSQL)`: Lưu trữ người dùng, mẫu thiệp, dữ liệu đám cưới, khách mời, lời chúc.
  * `Supabase Storage`: Bucket `wedding-media` (Public) để lưu ảnh cưới, ảnh đại diện cặp đôi, ảnh QR ngân hàng.
* **Cấu hình CI/CD GitHub Pages:**
  * Cấu hình `base: './'` trong `vite.config.ts`.
  * Tạo workflow `.github/workflows/deploy.yml` tự động build và deploy lên nhánh `gh-pages` mỗi khi push code.

---

## 4. CHI TIẾT NGHIỆP VỤ 5 TAB CHÍNH TRÊN THANH ĐIỀU HƯỚNG

Thanh điều hướng (Sticky Navbar) hiển thị xuyên suốt các trang chính gồm Logo bên trái và **5 Tab chính**:
1. **Trang chủ** (`/#/`)
2. **Cặp đôi đã tạo** (`/#/cap-doi-da-tao`)
3. **Kho giao diện** (`/#/kho-giao-dien`)
4. **Bảng giá** (`/#/bang-gia`)
5. **Đăng nhập** (`/#/dang-nhap`) *(Khi đã đăng nhập, tab này chuyển thành Avatar người dùng kèm menu: Quản lý thiệp của tôi, Tạo thiệp mới, Nâng cấp gói, Đăng xuất)*.

---

### TAB 1: TRANG CHỦ (HOME PAGE)
Trang chủ được cấu trúc theo đúng **8 phân khu (sections)** từ trên xuống dưới:

1. **Phân khu 1: Quảng cáo & Giới thiệu mở đầu (Hero Banner)**
   * Headline lãng mạn: *"Tạo Thiệp Cưới Online & Website Cưới Độc Đáo Trong 5 Phút"*
   * Sub-headline giới thiệu công cụ tạo thiệp hồng lãng mạn, gửi link mời cá nhân hóa không giới hạn qua Zalo, Facebook.
   * 2 nút CTA nổi bật: **"Tạo thiệp miễn phí ngay"** (màu hồng đậm `#E11D48`) và **"Khám phá kho giao diện"** (nền trắng viền hồng).
   * Minh họa bên phải: Mockup giao diện thiệp cưới hiển thị trên màn hình điện thoại và laptop với hiệu ứng lơ lửng nhẹ.

2. **Phân khu 2: Tính năng nổi bật của Website (Features Grid)**
   * Hiển thị dạng lưới 3 cột (6–8 thẻ tính năng) với icon tone hồng pastel:
     1. **Thiệp mời chuẩn Mobile-First:** Hiển thị mượt mà trên mọi điện thoại khi mở từ Zalo/Messenger.
     2. **Cá nhân hóa tên từng khách mời:** Tự động hiển thị *"Trân trọng kính mời: [Tên khách]"* theo từng đường link riêng.
     3. **Xác nhận tham dự (RSVP):** Khách mời xác nhận tham dự và số người đi cùng ngay trên thiệp.
     4. **Hộp mừng cưới QR Code:** Tích hợp mã QR ngân hàng riêng của Cô dâu & Chú rể giúp khách mừng cưới tiện lợi.
     5. **Sổ lưu bút trực tuyến:** Lưu giữ hàng ngàn lời chúc phúc ý nghĩa từ bạn bè, người thân.
     6. **Album ảnh & Câu chuyện tình yêu:** Trình chiếu bộ ảnh cưới sắc nét cùng timeline hành trình yêu.
     7. **Đếm ngược & Bản đồ chỉ đường:** Đồng hồ đếm ngược tới giờ G và nút mở trực tiếp Google Maps.
     8. **Nhạc nền lãng mạn:** Phát nhạc không lời du dương khi khách mở thiệp.

3. **Phân khu 3: Danh sách các cặp đôi đã tạo (Horizontal List)**
   * Tiêu đề: *"Cảm hứng từ các cặp đôi hạnh phúc"* kèm nút **"Xem tất cả →"** (điều hướng sang Tab *Cặp đôi đã tạo*).
   * Danh sách cuộn theo **chiều ngang (Horizontal Scroll / Carousel)** có nút điều hướng Trái/Phải.
   * Mỗi thẻ (Card) hiển thị: Ảnh bìa cặp đôi, Tên Cô dâu & Chú rể (VD: *Quốc Việt & Như Ý*), Ngày tổ chức (*Save the Date: 20/11/2026*), và nút **"Xem thiệp"**.

4. **Phân khu 4: Các mẫu giao diện thịnh hành của năm (Horizontal List)**
   * Tiêu đề: *"Top Giao Diện Thiệp Cưới Thịnh Hành 2026"* kèm nút **"Xem tất cả →"** (điều hướng sang Tab *Kho giao diện*).
   * Danh sách cuộn theo **chiều ngang (Horizontal Scroll)** hiển thị 6–8 mẫu nổi bật nhất.
   * Mỗi thẻ mẫu thiệp có badge `VIP` hoặc `Miễn phí`, tên mẫu, và 2 nút: **"Xem trước"** và **"Tạo thiệp"**.

5. **Phân khu 5: Tại sao nên chọn Website này (Why Choose Us)**
   * Bố cục 2 cột (1 bên hình ảnh cặp đôi hạnh phúc, 1 bên 4 lý do cốt lõi):
     * **Tiết kiệm chi phí & Thời gian:** Tạo thiệp miễn phí, không tốn chi phí in ấn & gửi thiệp giấy ở xa.
     * **Dễ dàng chỉnh sửa mọi lúc:** Sai giờ tiệc hay đổi địa điểm? Sửa ngay trên web, đường link đã gửi vẫn tự động cập nhật.
     * **Quản lý khách mời khoa học:** Thống kê chính xác số lượng khách xác nhận tham dự để đặt cỗ chuẩn xác.
     * **Lưu giữ kỷ niệm trọn đời:** Website cưới như một cuốn nhật ký số lưu giữ hình ảnh và lời chúc mãi mãi.

6. **Phân khu 6: Cách thực hiện (Sơ đồ quy trình 4 bước đơn giản)**
   * Sơ đồ trực quan gồm 4 bước nối tiếp nhau bằng đường kẻ nét đứt màu hồng:
     * **Bước 1: Chọn mẫu thiệp** — Duyệt kho giao diện VIP & Miễn phí, xem trước và chọn mẫu ưng ý.
     * **Bước 2: Nhập thông tin cưới** — Điền tên cô dâu chú rể, lịch trình tiệc, tải ảnh cưới & mã QR.
     * **Bước 3: Tùy chỉnh & Xuất bản** — Chọn nhạc nền, kiểm tra bản xem trước và xuất bản đường link riêng.
     * **Bước 4: Gửi thiệp & Quản lý** — Tạo link riêng cho từng khách, gửi qua Zalo/Messenger và theo dõi lời chúc.

7. **Phân khu 7: Câu hỏi thường gặp (FAQ Accordion)**
   * Danh sách câu hỏi dạng Accordion đóng/mở mượt mà:
     * *Tạo thiệp cưới online trên website có mất phí không?*
     * *Tôi có thể chỉnh sửa thông tin sau khi đã gửi link thiệp cho khách không?*
     * *Khách mời mở thiệp trên Zalo có cần cài đặt thêm ứng dụng nào không?*
     * *Làm thế nào để gửi thiệp có ghi sẵn tên riêng của từng khách mời?*
     * *Thiệp cưới online được lưu trữ trong bao lâu?*
     * *Tôi có thể tắt tính năng Hộp mừng cưới QR nếu gia đình không muốn hiển thị không?*

8. **Phân khu 8: Thông tin liên hệ & Footer**
   * Khu vực hỗ trợ tư vấn: Hotline, Email, Zalo OA, Giờ làm việc (8:00 - 22:00 hàng ngày).
   * Form liên hệ nhanh (Họ tên, Số điện thoại/Zalo, Nội dung cần hỗ trợ) lưu dữ liệu vào bảng `contact_messages` trên Supabase.
   * Footer 3 cột: Giới thiệu thương hiệu, Liên kết nhanh 5 tab, Chính sách bảo mật & Điều khoản sử dụng.

---

### TAB 2: CẶP ĐÔI ĐÃ TẠO (CREATED COUPLES SHOWCASE)
* **Mục đích:** Trưng bày danh sách các website cưới thực tế đã được người dùng tạo và công khai trên nền tảng.
* **Tính năng trang:**
  * Thanh tìm kiếm theo tên Cô dâu hoặc Chú rể.
  * Bộ lọc nhanh: *Mới nhất*, *Sắp diễn ra*, *Nhiều lượt xem*.
  * Lưới hiển thị (Grid 3–4 cột trên Desktop, 1–2 cột trên Mobile).
  * Mỗi Card hiển thị: Ảnh cưới đại diện tỉ lệ `3:4`, Tên cặp đôi, Ngày cưới, Tên mẫu giao diện đang sử dụng, Lượt xem, và nút **"Xem thiệp"** (mở trang thiệp cưới của cặp đôi đó).

---

### TAB 3: KHO GIAO DIỆN (TEMPLATE GALLERY)
* **Bộ lọc phong cách:** *Tất cả*, *Hồng lãng mạn*, *Hiện đại tối giản*, *Hoa lá nghệ thuật*, *Truyền thống sang trọng*.
* **Phân chia rõ 2 khu vực lớn:**
  1. **Khu vực 1: Giao diện VIP (Premium Templates)**
     * Header khu vực có biểu tượng Vương miện vàng, mô tả: *"Thiết kế độc quyền, hiệu ứng chuyển cảnh mượt mà, tùy biến bảng màu và mở khóa toàn bộ tính năng cao cấp."*
  2. **Khu vực 2: Giao diện Miễn phí (Free Templates)**
     * Header khu vực có biểu tượng Trái tim hồng, mô tả: *"Tinh tế, tối ưu hiển thị điện thoại, đầy đủ thông tin đám cưới cơ bản hoàn toàn miễn phí."*
* **Cấu trúc bắt buộc của mỗi Card Giao diện:**
  * Ảnh thumbnail mockup giao diện thiệp cưới (khi hover chuột vào ảnh, ảnh tự động cuộn dọc nhẹ để người dùng hình dung bố cục toàn trang).
  * Nhãn góc trên: Badge **`VIP`** (màu vàng ánh kim) hoặc **`Miễn phí`** (màu hồng pastel).
  * Tên mẫu giao diện & mô tả ngắn (1–2 dòng).
  * **2 Button hành động nằm cạnh nhau ở đáy Card:**
    1. **`Xem trước` (Preview):** Mở giao diện demo hoàn chỉnh của mẫu thiệp đó (có thanh công cụ phía trên cho phép chuyển đổi khung nhìn **Điện thoại / Máy tính** và nút **"Dùng mẫu này"**).
    2. **`Tạo thiệp` (Create Card):**
       * Nếu chưa đăng nhập: Mở Modal đăng nhập/đăng ký (sau khi đăng nhập tự động chuyển vào trang tạo thiệp với mẫu đã chọn).
       * Nếu đã đăng nhập: Mở trình khởi tạo thiệp mới áp dụng sẵn `template_id` này.

* **Danh sách mẫu giao diện khởi tạo (Seed Templates tham khảo iWedding):**
  * **Nhóm VIP (4 mẫu):**
    * `VIP-01` — **Elite VIP - Hồng Phấn Hoàng Gia** (Tùy biến tone màu, hiệu ứng hoa rơi, bố cục tạp chí).
    * `VIP-02` — **SlideFlex - Bản Giao Hưởng Tình Yêu** (Hiệu ứng trình diễn slide mượt mà, khung ảnh nghệ thuật).
    * `VIP-03` — **M-155 - Hồng Quý Phái & Vàng Kim** (Họa tiết hoa mẫu đơn 3D, sang trọng).
    * `VIP-04` — **M-148 - Tinh Tế Hoa Calla Lily** (Timeline câu chuyện tình yêu nghệ thuật, tone kem hồng).
  * **Nhóm Miễn phí (4 mẫu):**
    * `FREE-01` — **M-130 - Ngọt Ngào Sắc Hồng Pastel** (Mobile-First, đơn giản, lãng mạn).
    * `FREE-02` — **M-106 - Lãng Mạn Anh Đào** (Nhẹ nhàng, tập trung vào bộ ảnh cưới).
    * `FREE-03` — **M-140 - Thanh Lịch Mộng Mơ** (Họa tiết màu nước pastel).
    * `FREE-04` — **M-101 - Tối Giản Tinh Khôi** (Nền trắng hồng, font chữ thanh thoát).

---

### TAB 4: BẢNG GIÁ (PRICING & FEATURE COMPARISON)
* **Phần 1: 3 Thẻ Gói Dịch Vụ (Pricing Cards):**
  1. **Gói FREE (Khởi đầu)**
     * **Giá:** `0đ` *(Thời hạn 6 tháng)*
     * Mô tả: Trải nghiệm tạo thiệp cưới online cơ bản.
     * Quyền lợi chính: Dùng toàn bộ giao diện Miễn phí, tối đa 15 ảnh album, tối đa 50 link khách mời cá nhân hóa, bản đồ chỉ đường, đếm ngược, hộp mừng cưới QR cơ bản (có gắn dòng bản quyền nhỏ ở chân trang).
     * Nút CTA: *"Bắt đầu miễn phí"*
  2. **Gói BASIC (Tiết kiệm)**
     * **Giá:** `159.000đ` *(Thời hạn 2 năm — Thanh toán 1 lần)*
     * Mô tả: Đầy đủ tính năng tương tác cho đám cưới trọn vẹn.
     * Quyền lợi chính: Mở khóa giao diện Basic & Free, tối đa 60 ảnh album, tối đa 300 link khách mời, mở khóa **Sổ lưu bút lời chúc** & **Xác nhận tham dự (RSVP)**, chọn nhạc nền thư viện, **xóa bỏ quảng cáo/watermark**.
     * Nút CTA: *"Chọn gói Basic"*
  3. **Gói VIP (Trọn vẹn — Nổi bật với viền hồng/vàng & badge `Phổ biến nhất`)**
     * **Giá:** `359.000đ` *(Giá gốc `450.000đ` — Thời hạn 5 năm)*
     * Mô tả: Đẳng cấp, không giới hạn và lưu giữ kỷ niệm dài lâu.
     * Quyền lợi chính: **Mở khóa toàn bộ Kho giao diện VIP**, tối đa 500 ảnh chất lượng cao + nhúng Video cưới, **không giới hạn số lượng khách mời**, tải lên nhạc nền MP3 riêng, tùy chỉnh bảng màu & hiệu ứng hoa rơi, hỗ trợ cài đặt ưu tiên.
     * Nút CTA: *"Nâng cấp VIP ngay"*

* **Phần 2: Bảng So Sánh Chi Tiết Tính Năng (Feature Comparison Table):**
  * Đặt ngay bên dưới 3 thẻ giá, gồm 4 cột: `Tính năng` | `FREE (0đ)` | `BASIC (159k)` | `VIP (359k)`.
  * Các dòng so sánh chi tiết:
    * Thời hạn lưu trữ website (`6 tháng` | `2 năm` | `5 năm`)
    * Kho giao diện sử dụng (`Mẫu Miễn phí` | `Mẫu Free + Basic` | `Toàn bộ mẫu VIP & Free`)
    * Số lượng ảnh trong Album (`15 ảnh` | `60 ảnh` | `500 ảnh`)
    * Nhúng Video cưới YouTube (`✕` | `✓` | `✓`)
    * Link mời cá nhân hóa tên khách (`Tối đa 50 khách` | `Tối đa 300 khách` | `Không giới hạn`)
    * Sổ lưu bút lời chúc online (`✕` | `✓` | `✓`)
    * Form xác nhận tham dự (RSVP) (`✕` | `✓` | `✓`)
    * Hộp mừng cưới QR Code (`✓` | `✓` | `✓`)
    * Nhạc nền tự động (`Nhạc mặc định` | `Thư viện 20+ bài` | `Tự tải lên MP3 riêng`)
    * Hiệu ứng cánh hoa / trái tim rơi (`✕` | `✓` | `✓`)
    * Xóa logo/watermark chân trang (`✕` | `✓` | `✓`)

---

### TAB 5: ĐĂNG NHẬP & TRÌNH TẠO / QUẢN LÝ THIỆP (AUTH & STUDIO)
* **Trang Đăng nhập / Đăng ký (`/#/dang-nhap`):**
  * Thiết kế 2 cột lãng mạn: Bên trái là ảnh cưới pastel kèm trích dẫn tình yêu; Bên phải là tab chuyển đổi **Đăng nhập** / **Đăng ký** qua Supabase Auth (Email/Mật khẩu + nút Đăng nhập nhanh với Google).
* **Không gian Quản lý của Người dùng (`/#/quan-ly`):**
  * Danh sách các thiệp cưới đã tạo của tài khoản.
  * **Trình chỉnh sửa thiệp trực quan (Wedding Editor):**
    * Chia 2 nửa màn hình: **Cột trái (Form nhập liệu theo các tab)** và **Cột phải (Live Preview cập nhật ngay lập tức)**.
    * Các nhóm cấu hình:
      1. *Thông tin cơ bản:* Đường dẫn thiệp (`slug`), Tên Cô dâu, Tên Chú rể, Họ tên bố mẹ hai bên, Ngày cưới chính thức, Lời ngỏ.
      2. *Câu chuyện tình yêu:* Thêm/sửa/xóa các mốc thời gian (Ngày, Tiêu đề, Nội dung, Ảnh).
      3. *Sự kiện cưới:* Lễ Vu Quy (Nhà gái), Lễ Thành Hôn (Nhà trai), Tiệc Cưới (Ngày giờ, Địa điểm, Link Google Maps).
      4. *Album ảnh & Video:* Upload nhiều ảnh lên Supabase Storage, dán link YouTube.
      5. *Hộp mừng cưới QR:* Nhập thông tin ngân hàng & upload ảnh QR của Chú rể và Cô dâu.
      6. *Giao diện & Hiệu ứng:* Đổi mẫu giao diện, chọn nhạc nền, bật/tắt hiệu ứng hoa rơi, bật/tắt hiển thị công khai trên mục *Cặp đôi đã tạo*.
  * **Quản lý Khách mời & Lời chúc:**
    * Nhập danh sách khách mời -> Hệ thống tự động tạo link mời cá nhân hóa (VD: `https://<user>.github.io/<repo>/#/thiep/quoc-viet-nhu-y?to=Chị+Lan`) kèm nút **"Copy link"** và **"Gửi qua Zalo"**.
    * Bảng thống kê khách đã xác nhận tham dự (RSVP) và danh sách lời chúc từ Sổ lưu bút.

---

## 5. CẤU TRÚC TRANG THIỆP CƯỚI CÔNG KHAI (`/#/thiep/:slug`)
Tham khảo bố cục hoàn chỉnh từ `quocvietnhuy.iwedding.info`, trang thiệp cưới khi khách mời mở ra gồm các khối:
1. **Nút điều khiển nhạc nền nổi (Floating Music Player):** Đĩa nhạc xoay tròn ở góc dưới màn hình cho phép bật/tắt nhạc.
2. **Hero Section & Lời mời cá nhân hóa:** Ảnh cưới toàn màn hình, tên Cô dâu & Chú rể, ngày cưới, và khung thiệp mời trang trọng hiển thị tên khách mời lấy từ URL (`?to=...`, mặc định là *"Quý Khách"* nếu không có tham số).
3. **Giới thiệu Cặp đôi:** Ảnh chân dung Cô dâu & Chú rể, thông tin gia đình hai bên, lời cảm ơn.
4. **Đếm ngược Ngày Cưới (Countdown & Calendar):** Đồng hồ đếm ngược Ngày - Giờ - Phút - Giây kèm tờ lịch tháng có đánh dấu trái tim vào ngày cưới.
5. **Câu chuyện tình yêu (Love Story Timeline):** Các cột mốc kỷ niệm xen kẽ trái/phải.
6. **Sự kiện cưới (Wedding Events):** Các thẻ thông tin lễ cưới kèm nút **"Xem bản đồ"** và nút **"Xác nhận tham dự"** (mở modal RSVP).
7. **Album Hình Cưới (Photo Gallery):** Lưới ảnh cưới lãng mạn, bấm vào ảnh để xem chế độ phóng to (Lightbox).
8. **Sổ Lưu Bút (Guestbook):** Form nhập Tên + Lời chúc (có gợi ý câu chúc mẫu) -> Lưu trực tiếp vào Supabase và hiển thị danh sách lời chúc ngay bên dưới.
9. **Hộp Mừng Cưới (Wedding Gift Box):** Nút **"Mừng cưới"** hoặc khu vực hiển thị 2 thẻ QR Code của Chú rể & Cô dâu kèm nút copy nhanh số tài khoản.

---

## 6. THIẾT KẾ CƠ SỞ DỮ LIỆU SUPABASE (DATABASE SCHEMA SQL)

Chạy đoạn SQL sau trong **Supabase SQL Editor** để khởi tạo toàn bộ bảng, bảo mật RLS và dữ liệu mẫu:

```sql
-- 1. Bảng Profiles mở rộng từ auth.users
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  plan_type TEXT DEFAULT 'free' CHECK (plan_type IN ('free', 'basic', 'vip')),
  plan_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tự động tạo profile khi user đăng ký mới
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 2. Bảng Kho giao diện (Templates)
CREATE TABLE public.templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  tier TEXT DEFAULT 'free' CHECK (tier IN ('free', 'vip')),
  description TEXT,
  preview_image_url TEXT NOT NULL,
  theme_config JSONB DEFAULT '{}'::jsonb,
  is_trending BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Bảng Thiệp cưới / Website cưới của người dùng (Weddings)
CREATE TABLE public.weddings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.templates(id),
  slug TEXT UNIQUE NOT NULL,
  groom_name TEXT NOT NULL,
  bride_name TEXT NOT NULL,
  groom_info JSONB DEFAULT '{}'::jsonb, -- {full_name, father, mother, bio, avatar_url}
  bride_info JSONB DEFAULT '{}'::jsonb, -- {full_name, father, mother, bio, avatar_url}
  wedding_date DATE NOT NULL,
  cover_image_url TEXT,
  music_url TEXT,
  opening_message TEXT,
  love_stories JSONB DEFAULT '[]'::jsonb, -- [{date, title, description, image_url}]
  events JSONB DEFAULT '[]'::jsonb, -- [{title, date, time, location, address, map_url}]
  gallery_images JSONB DEFAULT '[]'::jsonb, -- [url1, url2, ...]
  youtube_url TEXT,
  bank_info JSONB DEFAULT '{}'::jsonb, -- {groom: {bank, account_no, account_name, qr_url}, bride: {...}}
  settings JSONB DEFAULT '{"show_gift_box": true, "show_guestbook": true, "petal_effect": true}'::jsonb,
  is_published BOOLEAN DEFAULT TRUE,
  is_public_showcase BOOLEAN DEFAULT TRUE,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Bảng Khách mời & Xác nhận tham dự (Guests & RSVP)
CREATE TABLE public.guests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wedding_id UUID REFERENCES public.weddings(id) ON DELETE CASCADE NOT NULL,
  guest_name TEXT NOT NULL,
  group_name TEXT DEFAULT 'Bạn bè',
  rsvp_status TEXT DEFAULT 'pending' CHECK (rsvp_status IN ('pending', 'attending', 'declined')),
  attendee_count INTEGER DEFAULT 1,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Bảng Sổ lưu bút lời chúc (Wishes)
CREATE TABLE public.wishes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wedding_id UUID REFERENCES public.weddings(id) ON DELETE CASCADE NOT NULL,
  sender_name TEXT NOT NULL,
  message TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Bảng Liên hệ tư vấn (Contact Messages)
CREATE TABLE public.contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone_or_email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BẬT ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Policies cơ bản
CREATE POLICY "Public read templates" ON public.templates FOR SELECT USING (true);
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Public read published weddings" ON public.weddings FOR SELECT USING (is_published = true OR auth.uid() = user_id);
CREATE POLICY "Users manage own weddings" ON public.weddings FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Public read approved wishes" ON public.wishes FOR SELECT USING (is_approved = true);
CREATE POLICY "Anyone can insert wishes" ON public.wishes FOR INSERT WITH CHECK (true);
CREATE POLICY "Owners manage wishes" ON public.wishes FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.weddings WHERE id = wedding_id AND user_id = auth.uid())
);

CREATE POLICY "Owners manage guests" ON public.guests FOR ALL USING (
  EXISTS (SELECT 1 FROM public.weddings WHERE id = wedding_id AND user_id = auth.uid())
);
CREATE POLICY "Public submit RSVP" ON public.guests FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can send contact message" ON public.contact_messages FOR INSERT WITH CHECK (true);
```

---

## 7. CẤU TRÚC THƯ MỤC DỰ ÁN (PROJECT STRUCTURE)

```text
rose-wedding/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Tự động build & deploy lên GitHub Pages
├── public/
│   └── music/                      # Nhạc nền cưới mặc định (.mp3)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Thanh điều hướng 5 tab chính
│   │   │   └── Footer.tsx          # Chân trang thông tin liên hệ
│   │   ├── home/
│   │   │   ├── HeroSection.tsx     # Quảng cáo mở đầu + hiệu ứng hoa rơi
│   │   │   ├── FeaturesSection.tsx # Tính năng của web
│   │   │   ├── CouplesCarousel.tsx # List ngang các cặp đã tạo
│   │   │   ├── TrendingCarousel.tsx# List ngang các mẫu thịnh hành
│   │   │   ├── WhyChooseUs.tsx     # Tại sao nên chọn website này
│   │   │   ├── HowItWorks.tsx      # Sơ đồ 4 bước thực hiện
│   │   │   ├── FaqSection.tsx      # Câu hỏi thường gặp
│   │   │   └── ContactSection.tsx  # Thông tin & form liên hệ
│   │   ├── templates/
│   │   │   ├── TemplateCard.tsx    # Card mẫu thiệp (kèm 2 nút: Xem trước & Tạo thiệp)
│   │   │   └── PreviewModal.tsx    # Modal xem trước giao diện Desktop/Mobile
│   │   └── common/
│   │       └── PetalFallEffect.tsx # Hiệu ứng cánh hoa hồng rơi lãng mạn
│   ├── wedding-themes/             # Các component render giao diện thiệp mời thực tế
│   │   ├── RomanticPinkTheme.tsx   # Giao diện Hồng Pastel lãng mạn (M-130 / Elite VIP)
│   │   ├── LuxuryFloralTheme.tsx   # Giao diện Hoa Quý Phái (M-155)
│   │   └── MinimalistTheme.tsx     # Giao diện Tối Giản Tinh Khôi (M-101)
│   ├── pages/
│   │   ├── HomePage.tsx            # Tab 1: Trang chủ
│   │   ├── CouplesPage.tsx         # Tab 2: Cặp đôi đã tạo
│   │   ├── TemplatesPage.tsx       # Tab 3: Kho giao diện (VIP & Miễn phí)
│   │   ├── PricingPage.tsx         # Tab 4: Bảng giá 3 gói + Bảng so sánh
│   │   ├── AuthPage.tsx            # Tab 5: Đăng nhập / Đăng ký
│   │   ├── DashboardPage.tsx       # Quản lý danh sách thiệp & khách mời
│   │   ├── WeddingEditorPage.tsx   # Trình chỉnh sửa thiệp trực quan
│   │   └── PublicWeddingPage.tsx   # Trang thiệp cưới công khai (/#/thiep/:slug)
│   ├── lib/
│   │   ├── supabase.ts             # Khởi tạo Supabase Client
│   │   └── seedData.ts             # Dữ liệu mẫu fallback (Mẫu thiệp & Cặp đôi mẫu)
│   ├── types/
│   │   └── database.ts             # TypeScript interfaces
│   ├── App.tsx                     # Cấu hình HashRouter & Routes
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 8. LỘ TRÌNH VIBE CODING THEO TỪNG BƯỚC (IMPLEMENTATION ROADMAP)

Bạn có thể copy lần lượt từng giai đoạn dưới đây để yêu cầu AI lập trình từng phần chắc chắn, tránh lỗi:

* **Giai đoạn 1 — Khởi tạo dự án & Design System:**
  > *"Dựa vào file `spec.md`, hãy khởi tạo dự án React + Vite + TypeScript + Tailwind CSS với bảng màu hồng lãng mạn (`#FFF9FA`, `#FFF0F3`, `#E11D48`), cấu hình `HashRouter` để deploy lên GitHub Pages, tạo sẵn `seedData.ts` (8 mẫu thiệp VIP/Free và 6 cặp đôi mẫu) và xây dựng `Navbar` 5 tab + `Footer`."*
* **Giai đoạn 2 — Xây dựng Trang chủ & 3 Tab Công khai:**
  > *"Xây dựng hoàn chỉnh Tab `Trang chủ` với đầy đủ 8 phân khu (Hero, Tính năng, List ngang Cặp đôi đã tạo, List ngang Mẫu thịnh hành, Tại sao chọn chúng tôi, Sơ đồ 4 bước, FAQ, Liên hệ), Tab `Cặp đôi đã tạo`, Tab `Kho giao diện` (chia 2 khu VIP và Miễn phí, mỗi card có 2 nút Xem trước & Tạo thiệp), và Tab `Bảng giá` (3 gói Free/Basic/VIP + bảng so sánh tính năng)."*
* **Giai đoạn 3 — Xây dựng Trang Thiệp Cưới Công Khai (`/#/thiep/:slug`):**
  > *"Xây dựng trang thiệp cưới công khai tham khảo `quocvietnhuy.iwedding.info` gồm: Màn hình mở thiệp + lời mời cá nhân hóa qua query `?to=`, Nhạc nền, Giới thiệu Cô dâu & Chú rể, Đồng hồ đếm ngược, Câu chuyện tình yêu, Sự kiện cưới + Google Maps, Album ảnh Lightbox, Sổ lưu bút lời chúc, Hộp mừng cưới QR Code và Modal xác nhận tham dự (RSVP)."*
* **Giai đoạn 4 — Kết nối Supabase & Trình tạo/chỉnh sửa thiệp (Studio):**
  > *"Tích hợp Supabase Auth cho Tab `Đăng nhập`, kết nối Database & Storage theo schema trong `spec.md`. Xây dựng trang `Dashboard` quản lý thiệp, quản lý danh sách khách mời tự động tạo link mời riêng, và trang `WeddingEditor` chỉnh sửa thông tin thiệp kèm Live Preview theo thời gian thực."*
* **Giai đoạn 5 — Tối ưu & Deploy GitHub Pages:**
  > *"Kiểm tra responsive trên mobile, thêm file `.github/workflows/deploy.yml` để tự động deploy lên GitHub Pages và hướng dẫn cấu hình biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`."*