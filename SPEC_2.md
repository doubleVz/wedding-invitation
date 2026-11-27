# ĐẶC TẢ DỰ ÁN (SPECIFICATION): NỀN TẢNG TẠO THIỆP CƯỚI ONLINE & WEBSITE CƯỚI

## 1. TỔNG QUAN DỰ ÁN (PROJECT OVERVIEW)
* **Tên dự án gợi ý:** **RoséWedding** (hoặc *Tình Hồng Wedding*)
* **Mục tiêu:** Xây dựng nền tảng web cho phép các cặp đôi tự thiết kế, tùy chỉnh và xuất bản **Thiệp cưới online / Website cưới cá nhân hóa** một cách nhanh chóng mà không cần kiến thức lập trình.
* **Tham chiếu nghiệp vụ & giao diện:**
  * Nền tảng tạo thiệp: Lấy cảm hứng từ `biihappy.com/iwedding` (kho giao diện chia Free/VIP, trình chỉnh sửa trực quan, quản lý khách mời, bảng giá so sánh).
  * Trang thiệp cưới công khai (Public Invitation): Lấy cảm hứng từ mẫu thực tế `quocvietnhuy.iwedding.info` (đầy đủ màn hình mở thiệp, thông tin cô dâu chú rể, đếm ngược, câu chuyện tình yêu, sự kiện cưới, album ảnh, sổ lưu bút, hộp mừng cưới QR, nhạc nền).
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

* **Hệ thống Font chữ Việt hóa Import sẵn (Google Fonts hỗ trợ đầy đủ dấu Tiếng Việt):**
  * **Font mặc định hệ thống Landing Page:**
    * Tiêu đề: `Playfair Display`, `Cormorant Garamond`
    * Nội dung / UI: `Be Vietnam Pro`, `Plus Jakarta Sans`
  * **Thư viện Font Việt hóa tích hợp sẵn trong Trình chỉnh sửa thiệp (`FontPicker`):**
    Import sẵn qua Google Fonts trong `index.html` để người dùng tùy chọn cho từng đoạn text/tiêu đề khi thiết kế thiệp:
    1. **Nhóm Chữ viết tay / Thư pháp lãng mạn (Script & Calligraphy):**
       * `Dancing Script` (Mềm mại, bay bổng — rất hợp tên Cô dâu & Chú rể)
       * `Great Vibes` (Cổ điển, quý phái, nét thanh nét đậm)
       * `Charm` (Nét bút mềm thanh thoát, dễ đọc)
       * `Mali` (Dễ thương, tự nhiên, trẻ trung)
       * `Srisakdi` (Nghệ thuật, độc đáo)
    2. **Nhóm Cổ điển / Sang trọng (Serif):**
       * `Playfair Display` (Trang trọng chuẩn tạp chí cưới)
       * `Cormorant Garamond` (Thanh lịch, tinh tế)
       * `Lora` (Ấm áp, hài hòa cho lời ngỏ & câu chuyện)
       * `Philosopher` (Nét uốn nghệ thuật nhẹ nhàng)
       * `Prata` (Sắc sảo, hiện đại)
    3. **Nhóm Hiện đại / Tối giản (Sans-serif):**
       * `Be Vietnam Pro` (Chuẩn mực, rõ nét mọi kích thước)
       * `Plus Jakarta Sans` (Trẻ trung, hiện đại)
       * `Montserrat` (Thanh thoát, sang trọng)
       * `Quicksand` (Bo tròn mềm mại, nhẹ nhàng)

* **Hiệu ứng thị giác:**
  * Bo góc mềm mại (`rounded-2xl`), đổ bóng hồng nhẹ (`shadow-sm shadow-pink-200/50`).
  * Hiệu ứng cánh hoa đào / trái tim rơi nhẹ nhàng (CSS/Canvas particles) tại Hero Banner trang chủ và trang thiệp mời.

---

## 3. KIẾN TRÚC CÔNG NGHỆ & GIẢI PHÁP DEPLOY GITHUB PAGES
* **Frontend Stack:** React 18+ (Vite) + TypeScript + Tailwind CSS + Lucide React (Icons) + Framer Motion.
* **Xử lý Routing trên GitHub Pages (`*.github.io`):**
  * Vì GitHub Pages chỉ phục vụ file tĩnh và không hỗ trợ server-side rewrite mặc định, ứng dụng **bắt buộc dùng `HashRouter`** của `react-router-dom` để đảm bảo không gặp lỗi `404 Not Found` khi tải lại trang (F5) hoặc chia sẻ link qua Zalo/Messenger:
    * Trang chủ: `/#/`
    * Cặp đôi đã tạo: `/#/cap-doi-da-tao`
    * Kho giao diện: `/#/kho-giao-dien`
    * Bảng giá: `/#/bang-gia`
    * Đăng nhập / Đăng ký: `/#/dang-nhap` (hỗ trợ query redirect, VD: `/#/dang-nhap?redirect=/chinh-sua/new`)
    * **Trình tạo thiệp mới:** `/#/chinh-sua/new` (hỗ trợ query mẫu giao diện, VD: `/#/chinh-sua/new?template=VIP-01`)
    * **Trình chỉnh sửa thiệp đã lưu:** `/#/chinh-sua/:id`
    * Quản lý danh sách thiệp & khách mời: `/#/quan-ly`
    * Trang thiệp cưới công khai: `/#/thiep/:slug` (hỗ trợ tên khách mời: `/#/thiep/quoc-viet-nhu-y?to=Anh+Minh+Hoàng`)
* **Supabase Services:**
  * `Supabase Auth`: Đăng nhập/Đăng ký qua Email & Password, Google OAuth.
  * `Supabase Database (PostgreSQL)`: Lưu trữ người dùng, mẫu thiệp, dữ liệu đám cưới (bao gồm cấu hình Gate, các khối nội dung, khối tùy chọn, hiệu ứng & font chữ), khách mời, lời chúc.
  * `Supabase Storage`: Bucket `wedding-media` (Public) để lưu ảnh cưới, ảnh bìa Gate, ảnh đại diện cặp đôi, ảnh QR ngân hàng.
* **Cấu hình CI/CD GitHub Pages:**
  * Cấu hình `base: './'` trong `vite.config.ts`.
  * Tạo workflow `.github/workflows/deploy.yml` tự động build và deploy lên nhánh `gh-pages` mỗi khi push code.

---

## 4. CHI TIẾT NGHIỆP VỤ 5 TAB CHÍNH & LUỒNG TẠO THIỆP

Thanh điều hướng (Sticky Navbar) hiển thị xuyên suốt các trang chính gồm Logo bên trái và **5 Tab chính**:
1. **Trang chủ** (`/#/`)
2. **Cặp đôi đã tạo** (`/#/cap-doi-da-tao`)
3. **Kho giao diện** (`/#/kho-giao-dien`)
4. **Bảng giá** (`/#/bang-gia`)
5. **Đăng nhập** (`/#/dang-nhap`) *(Khi đã đăng nhập, tab này chuyển thành Avatar người dùng kèm menu: Quản lý thiệp của tôi, Tạo thiệp mới `/#/chinh-sua/new`, Nâng cấp gói, Đăng xuất)*.

### LUỒNG ĐIỀU HƯỚNG KHI BẤM "TẠO THIỆP MIỄN PHÍ NGAY" (AUTH-GUARDED FLOW)
Áp dụng thống nhất cho nút **"Tạo thiệp miễn phí ngay"** ở Trang chủ, nút **"Tạo thiệp"** ở từng Card mẫu giao diện, và nút **"Bắt đầu miễn phí"** ở Bảng giá:
1. **Kiểm tra trạng thái đăng nhập (Supabase Auth Session):**
   * **Trường hợp 1 — Đã đăng nhập:** Chuyển hướng thẳng trực tiếp đến đường dẫn **`/#/chinh-sua/new`** (nếu bấm từ một mẫu giao diện cụ thể thì truyền kèm `?template=<code_mẫu>` để nạp sẵn giao diện đó).
   * **Trường hợp 2 — Chưa đăng nhập:** Chuyển hướng sang trang đăng nhập **`/#/dang-nhap?redirect=/chinh-sua/new`** (hoặc kèm `&template=<code_mẫu>`). Sau khi người dùng đăng nhập hoặc đăng ký thành công, hệ thống **tự động điều hướng ngay lập tức đến `/#/chinh-sua/new`**.

---

### TAB 1: TRANG CHỦ (HOME PAGE)
Trang chủ được cấu trúc theo đúng **8 phân khu (sections)** từ trên xuống dưới:

1. **Phân khu 1: Quảng cáo & Giới thiệu mở đầu (Hero Banner)**
   * Headline lãng mạn: *"Tạo Thiệp Cưới Online & Website Cưới Độc Đáo Trong 5 Phút"*
   * Sub-headline giới thiệu công cụ tạo thiệp hồng lãng mạn, gửi link mời cá nhân hóa không giới hạn qua Zalo, Facebook.
   * 2 nút CTA nổi bật:
     * **"Tạo thiệp miễn phí ngay"** (màu hồng đậm `#E11D48` — kích hoạt luồng kiểm tra đăng nhập -> `/#/chinh-sua/new`).
     * **"Khám phá kho giao diện"** (nền trắng viền hồng -> `/#/kho-giao-dien`).
   * Minh họa bên phải: Mockup giao diện thiệp cưới hiển thị trên màn hình điện thoại và laptop với hiệu ứng lơ lửng nhẹ.

2. **Phân khu 2: Tính năng nổi bật của Website (Features Grid)**
   * Hiển thị dạng lưới 3 cột (6–8 thẻ tính năng) với icon tone hồng pastel:
     1. **Màn hình Mở thiệp (Gate) ấn tượng:** Hiệu ứng mở phong bì / mở cánh cửa lãng mạn trước khi bước vào thiệp chính.
     2. **Cá nhân hóa tên từng khách mời:** Tự động hiển thị *"Trân trọng kính mời: [Tên khách]"* theo từng đường link riêng.
     3. **Xác nhận tham dự (RSVP):** Khách mời xác nhận tham dự và số người đi cùng ngay trên thiệp.
     4. **Hộp mừng cưới QR Code:** Tích hợp mã QR ngân hàng riêng của Cô dâu & Chú rể giúp khách mừng cưới tiện lợi.
     5. **Sổ lưu bút trực tuyến:** Lưu giữ hàng ngàn lời chúc phúc ý nghĩa từ bạn bè, người thân.
     6. **Tùy biến Font chữ & Khối nội dung:** Tự do thêm/xóa các khối nội dung và chọn hàng chục font Việt hóa nghệ thuật.
     7. **Đếm ngược & Bản đồ chỉ đường:** Đồng hồ đếm ngược tới giờ G và nút mở trực tiếp Google Maps.
     8. **Nhạc nền & Hiệu ứng toàn trang:** Phát nhạc du dương kèm hiệu ứng cánh hoa rơi, trái tim bay.

3. **Phân khu 3: Danh sách các cặp đôi đã tạo (Horizontal List)**
   * Tiêu đề: *"Cảm hứng từ các cặp đôi hạnh phúc"* kèm nút **"Xem tất cả →"** (điều hướng sang Tab *Cặp đôi đã tạo*).
   * Danh sách cuộn theo **chiều ngang (Horizontal Scroll / Carousel)** có nút điều hướng Trái/Phải.
   * Mỗi thẻ (Card) hiển thị: Ảnh bìa cặp đôi, Tên Cô dâu & Chú rể (VD: *Quốc Việt & Như Ý*), Ngày tổ chức (*Save the Date: 20/11/2026*), và nút **"Xem thiệp"**.

4. **Phân khu 4: Các mẫu giao diện thịnh hành của năm (Horizontal List)**
   * Tiêu đề: *"Top Giao Diện Thiệp Cưới Thịnh Hành 2026"* kèm nút **"Xem tất cả →"** (điều hướng sang Tab *Kho giao diện*).
   * Danh sách cuộn theo **chiều ngang (Horizontal Scroll)** hiển thị 6–8 mẫu nổi bật nhất.
   * Mỗi thẻ mẫu thiệp có badge `VIP` hoặc `Miễn phí`, tên mẫu, và 2 nút: **"Xem trước"** và **"Tạo thiệp"** (dẫn tới `/#/chinh-sua/new?template=...` sau khi xác thực đăng nhập).

5. **Phân khu 5: Tại sao nên chọn Website này (Why Choose Us)**
   * Bố cục 2 cột (1 bên hình ảnh cặp đôi hạnh phúc, 1 bên 4 lý do cốt lõi):
     * **Tiết kiệm chi phí & Thời gian:** Tạo thiệp miễn phí, không tốn chi phí in ấn & gửi thiệp giấy ở xa.
     * **Dễ dàng chỉnh sửa mọi lúc:** Sai giờ tiệc hay đổi địa điểm? Sửa ngay trên web, đường link đã gửi vẫn tự động cập nhật.
     * **Quản lý khách mời khoa học:** Thống kê chính xác số lượng khách xác nhận tham dự để đặt cỗ chuẩn xác.
     * **Lưu giữ kỷ niệm trọn đời:** Website cưới như một cuốn nhật ký số lưu giữ hình ảnh và lời chúc mãi mãi.

6. **Phân khu 6: Cách thực hiện (Sơ đồ quy trình 4 bước đơn giản)**
   * Sơ đồ trực quan gồm 4 bước nối tiếp nhau bằng đường kẻ nét đứt màu hồng:
     * **Bước 1: Chọn mẫu thiệp** — Duyệt kho giao diện VIP & Miễn phí, xem trước và chọn mẫu ưng ý.
     * **Bước 2: Nhập thông tin cưới** — Thiết kế phần mở thiệp, điền thông tin cô dâu chú rể, sự kiện, ảnh cưới & mã QR.
     * **Bước 3: Tùy chỉnh & Xuất bản** — Chọn font chữ Việt hóa, hiệu ứng toàn trang và xuất bản đường link riêng.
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
       * Nếu chưa đăng nhập: Chuyển tới `/#/dang-nhap?redirect=/chinh-sua/new&template=<code_mẫu>`, sau khi đăng nhập tự động mở `/#/chinh-sua/new?template=<code_mẫu>`.
       * Nếu đã đăng nhập: Mở thẳng `/#/chinh-sua/new?template=<code_mẫu>`.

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
     * Nút CTA: *"Bắt đầu miễn phí"* (dẫn tới `/#/chinh-sua/new` nếu đã đăng nhập, hoặc qua trang đăng nhập nếu chưa đăng nhập).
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

### TAB 5: ĐĂNG NHẬP & TRÌNH TẠO / CHỈNH SỬA THIỆP STUDIO (`/#/chinh-sua/new`)
* **Trang Đăng nhập / Đăng ký (`/#/dang-nhap`):**
  * Thiết kế 2 cột lãng mạn: Bên trái là ảnh cưới pastel kèm trích dẫn tình yêu; Bên phải là tab chuyển đổi **Đăng nhập** / **Đăng ký** qua Supabase Auth (Email/Mật khẩu + nút Đăng nhập nhanh với Google).
  * Xử lý tham số `redirect`: Nếu URL có `?redirect=/chinh-sua/new` (kèm các tham số khác như `template`), ngay khi đăng nhập/đăng ký thành công sẽ tự động điều hướng tới đúng đường dẫn đích đó.

* **Không gian Trình Tạo & Chỉnh Sửa Thiệp (`/#/chinh-sua/new` và `/#/chinh-sua/:id`):**
  * **Bố cục 3 khu vực trên màn hình (Studio Workspace):**
    1. **Thanh Topbar Studio (Trên cùng):** Nút quay lại Trang chủ / Quản lý, Ô nhập đường dẫn thiệp (`slug`), Nút chuyển chế độ xem trước (**Điện thoại** / **Máy tính**), Nút **"Xem thử Gate mở thiệp"**, Nút **"Lưu nháp"** và Nút **"Xuất bản thiệp"**.
    2. **Khu vực Bên Trái Ngoài Cùng (Cây Sơ Đồ Công Cụ — Navigation Tree Sidebar, rộng ~260px):**
       Hiển thị cấu trúc cây phân cấp (Tree View) gồm **3 nhánh Cha chính** có thể đóng/mở mượt mà:

       * **Cha 1: `Phần mở thiệp` (Invitation Gate Design)**
         * Cho phép người dùng thiết kế màn hình cổng chào / phong bì mở thiệp hiển thị đầu tiên khi khách bấm vào link.
         * Các tùy chọn thiết lập khi bấm vào nhánh này:
           * Bật/tắt màn hình Gate mở thiệp.
           * Chọn kiểu hiệu ứng mở Gate: *Mở cánh cửa đôi sang trọng*, *Mở phong bì thư niêm phong sáp*, *Kéo rèm lụa hồng*, *Hiệu ứng mờ dần (Fade)*.
           * Ảnh bìa màn hình mở thiệp (Upload lên Supabase Storage hoặc chọn ảnh có sẵn).
           * Tiêu đề mở đầu (VD: *"Trân trọng kính mời"*), Tên hiển thị cặp đôi trên Gate, Chữ trên nút bấm (VD: *"Mở thiệp cưới"*), màu sắc nút & lớp phủ nền.

       * **Cha 2: `Khối Menu` (Content Sections Tree)**
         * Quản lý toàn bộ các khối nội dung xuất hiện trên thanh Menu điều hướng và thân trang thiệp cưới.
         * Bao gồm **5 Khối cố định** (hiển thị dạng nhánh con bên dưới *Khối Menu*, có icon khóa nhẹ biểu thị khối mặc định và công tắc ẩn/hiện nhanh):
           1. **`Thông tin cơ bản`**: Đường dẫn (`slug`), Tên Cô dâu & Chú rể, Họ tên bố mẹ hai bên, Tiểu sử ngắn, Ảnh chân dung, Ngày cưới chính thức, Lời ngỏ mời cưới.
           2. **`Câu chuyện`**: Quản lý danh sách các cột mốc hành trình tình yêu (Thêm/sửa/xóa mốc thời gian: Ngày tháng, Tiêu đề, Nội dung kỷ niệm, Ảnh minh họa).
           3. **`Sự kiện cưới`**: Quản lý các buổi lễ (Lễ Vu Quy nhà gái, Lễ Thành Hôn nhà trai, Tiệc Cưới: Ngày, Giờ, Tên địa điểm, Địa chỉ, Link Google Maps, bật/tắt nút Xác nhận tham dự RSVP).
           4. **`Album và Video`**: Upload nhiều ảnh cưới lên Supabase Storage, sắp xếp thứ tự ảnh, dán link Video cưới YouTube.
           5. **`Mừng cưới QR`**: Nhập thông tin tài khoản ngân hàng & upload mã QR của Chú rể và Cô dâu, lời nhắn cảm ơn.
         * **Tính năng Thêm & Xóa Khối Tùy Chọn (Dynamic Custom Blocks):**
           * Ở cuối danh sách nhánh con của `Khối Menu` có nút **`+ Thêm khối tùy chọn`** (màu hồng nổi bật).
           * Khi bấm thêm, người dùng có thể chọn loại khối muốn tạo thêm:
             * *Khối Quy định trang phục (Dresscode)* — Bảng màu gợi ý trang phục cho khách mời.
             * *Khối Lịch trình ngày cưới (Wedding Timeline)* — Các khung giờ đón khách, làm lễ, khai tiệc, tung hoa.
             * *Khối Lời cảm ơn (Thank You Note)* — Lời tri ân sau tiệc cưới.
             * *Khối Tự do (Custom Text & Image Block)* — Cho phép đặt tên Menu tùy ý, nhập tiêu đề, đoạn văn bản và chèn hình ảnh minh họa.
           * Mỗi khối tùy chọn tạo thêm sẽ xuất hiện ngay trong cây `Khối Menu` và có **nút `Xóa khối` (icon thùng rác kèm xác nhận)** để người dùng xóa bất cứ lúc nào.

       * **Cha 3: `Giao diện web` (Global Page Theme & Effects)**
         * Cho phép người dùng cấu hình giao diện và hiệu ứng chung áp dụng cho **toàn bộ trang web cưới**:
           * **Đổi mẫu giao diện (Template Switcher):** Chuyển đổi nhanh giữa các mẫu Free/VIP ngay trong trình chỉnh sửa.
           * **Bảng màu chủ đạo (Color Theme):** Chọn bộ màu (Hồng Pastel, Đỏ Đô Truyền Thống, Vàng Kem Hoàng Gia, Xanh Mint Nhẹ Nhàng) hoặc tự chọn mã màu nhấn.
           * **Font chữ mặc định toàn trang:** Thiết lập font chữ chung cho tiêu đề và nội dung toàn page.
           * **Nhạc nền tự động:** Chọn bài hát từ thư viện nhạc cưới lãng mạn hoặc tải lên file `.mp3` riêng.
           * **Hiệu ứng chung toàn trang (Global Effects):**
             * Hiệu ứng rơi toàn màn hình: *Không hiệu ứng*, *Cánh hoa đào rơi*, *Trái tim hồng bay*, *Ánh kim tuyến lấp lánh*, *Bông tuyết nhẹ*.
             * Hiệu ứng chuyển động khi cuộn trang (Scroll Animation): *Mượt mà (Fade Up)*, *Phóng to nhẹ (Zoom In)*, *Tắt*.
             * Bật/tắt Sổ lưu bút lời chúc trực tuyến ở cuối trang.

    3. **Khu vực Giữa (Bảng Nhập Liệu Chi Tiết & Thanh Chọn Font Việt Hóa, rộng ~380px):**
       * Hiển thị form nhập liệu tương ứng với mục đang được chọn ở Cây công cụ bên trái.
       * **Tích hợp Bộ chọn Font chữ Việt hóa (`FontPicker`) tại các trường nhập Text:**
         * Ngay cạnh hoặc phía trên mỗi ô nhập liệu văn bản (Tiêu đề Gate, Tên cặp đôi, Lời ngỏ, Tiêu đề khối, Nội dung câu chuyện, Nội dung khối tùy chọn...), hiển thị dropdown **`Chọn Font chữ`** liệt kê danh sách các font Việt hóa đã import sẵn (`Dancing Script`, `Great Vibes`, `Charm`, `Playfair Display`, `Cormorant Garamond`, `Lora`, `Philosopher`, `Be Vietnam Pro`, `Montserrat`, `Quicksand`...).
         * Tên mỗi font trong dropdown được **render bằng chính kiểu chữ đó** để người dùng dễ dàng xem trước và chọn lựa.
         * Kèm theo tùy chọn nhanh về cỡ chữ (Nhỏ / Vừa / Lớn) và màu chữ cho đoạn text đó.

    4. **Khu vực Bên Phải (Live Preview Canvas — Chiếm phần không gian còn lại):**
       * Hiển thị bản xem trước trực tiếp của trang thiệp cưới, tự động cuộn mượt tới đúng phân khu mà người dùng đang bấm chọn ở Cây công cụ bên trái và cập nhật ngay lập tức từng ký tự, font chữ, hình ảnh hay hiệu ứng vừa thay đổi.

* **Không gian Quản lý Danh sách Thiệp & Khách mời (`/#/quan-ly`):**
  * Danh sách các thiệp cưới đã tạo của tài khoản kèm nút **"Chỉnh sửa"** (mở `/#/chinh-sua/:id`), **"Xem thiệp"** (`/ #/thiep/:slug`), và **"Tạo thiệp mới"** (`/#/chinh-sua/new`).
  * Quản lý danh sách khách mời -> Tự động tạo link mời cá nhân hóa (`?to=Tên+Khách`) kèm nút Copy & Gửi Zalo, thống kê xác nhận tham dự (RSVP) và quản lý lời chúc từ Sổ lưu bút.

---

## 5. CẤU TRÚC TRANG THIỆP CƯỚI CÔNG KHAI (`/#/thiep/:slug`)
Tham khảo bố cục hoàn chỉnh từ `quocvietnhuy.iwedding.info` kết hợp các tính năng nâng cấp:
0. **Màn hình Mở Thiệp (Invitation Gate — Nếu được bật):** Hiển thị toàn màn hình đầu tiên với ảnh bìa, tên khách mời (`?to=...`), hiệu ứng mở cửa / mở phong bì / kéo rèm khi khách bấm nút *"Mở thiệp"*, đồng thời kích hoạt phát nhạc nền.
1. **Hiệu ứng toàn trang & Nút nhạc nền nổi:** Hiệu ứng cánh hoa/trái tim rơi xuyên suốt trang và đĩa nhạc xoay tròn ở góc màn hình.
2. **Hero Section & Lời mời cá nhân hóa:** Ảnh cưới toàn màn hình, tên Cô dâu & Chú rể (hiển thị đúng font chữ Việt hóa đã chọn), ngày cưới, và khung thiệp mời trang trọng.
3. **Khối 1 — Thông tin cơ bản (Giới thiệu Cặp đôi & Đếm ngược):** Ảnh chân dung Cô dâu & Chú rể, thông tin gia đình hai bên, lời cảm ơn, đồng hồ đếm ngược Ngày - Giờ - Phút - Giây kèm tờ lịch tháng đánh dấu ngày cưới.
4. **Khối 2 — Câu chuyện tình yêu (Love Story Timeline):** Các cột mốc kỷ niệm xen kẽ trái/phải.
5. **Khối 3 — Sự kiện cưới (Wedding Events):** Các thẻ thông tin lễ cưới kèm nút **"Xem bản đồ"** và nút **"Xác nhận tham dự"** (mở modal RSVP).
6. **Khối 4 — Album Hình Cưới & Video (Photo Gallery & Video):** Lưới ảnh cưới Lightbox và trình phát Video cưới YouTube.
7. **Các Khối Tùy Chọn (Custom Blocks — Nếu người dùng có thêm):** Hiển thị đúng vị trí/thứ tự (VD: Dresscode, Lịch trình chi tiết, Lời cảm ơn, Khối nội dung tự do).
8. **Sổ Lưu Bút (Guestbook):** Form nhập Tên + Lời chúc -> Lưu trực tiếp vào Supabase và hiển thị danh sách lời chúc ngay bên dưới.
9. **Khối 5 — Hộp Mừng Cưới (Wedding Gift Box):** Hiển thị 2 thẻ QR Code của Chú rể & Cô dâu kèm nút copy nhanh số tài khoản.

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
  
  -- Cấu hình Cha 1: Phần mở thiệp (Gate)
  gate_config JSONB DEFAULT '{
    "enabled": true,
    "style": "envelope",
    "cover_image_url": "",
    "subtitle": "Trân trọng kính mời",
    "button_text": "Mở thiệp cưới",
    "title_font": "Great Vibes",
    "body_font": "Be Vietnam Pro"
  }'::jsonb,

  -- Cấu hình Cha 2: 5 Khối Menu cố định
  groom_info JSONB DEFAULT '{}'::jsonb, -- {full_name, father, mother, bio, avatar_url}
  bride_info JSONB DEFAULT '{}'::jsonb, -- {full_name, father, mother, bio, avatar_url}
  wedding_date DATE NOT NULL,
  cover_image_url TEXT,
  opening_message TEXT,
  love_stories JSONB DEFAULT '[]'::jsonb, -- [{id, date, title, description, image_url, title_font, body_font}]
  events JSONB DEFAULT '[]'::jsonb, -- [{id, title, date, time, location, address, map_url}]
  gallery_images JSONB DEFAULT '[]'::jsonb, -- [url1, url2, ...]
  youtube_url TEXT,
  bank_info JSONB DEFAULT '{}'::jsonb, -- {groom: {bank, account_no, account_name, qr_url}, bride: {...}}

  -- Cấu hình Cha 2 (mở rộng): Các khối tùy chọn do người dùng thêm/xóa
  custom_blocks JSONB DEFAULT '[]'::jsonb, -- [{id, type, menu_title, heading, content, image_url, heading_font, content_font, extra_data}]

  -- Cấu hình Cha 3: Giao diện web, Font chữ & Hiệu ứng chung toàn trang
  music_url TEXT,
  settings JSONB DEFAULT '{
    "primary_color": "#E11D48",
    "heading_font": "Playfair Display",
    "body_font": "Be Vietnam Pro",
    "couple_name_font": "Dancing Script",
    "global_effect": "petals",
    "scroll_animation": "fade-up",
    "show_gift_box": true,
    "show_guestbook": true,
    "fixed_blocks_visibility": {
      "basic_info": true,
      "love_story": true,
      "events": true,
      "gallery_video": true,
      "gift_qr": true
    }
  }'::jsonb,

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
│       └── deploy.yml                  # Tự động build & deploy lên GitHub Pages
├── public/
│   └── music/                          # Nhạc nền cưới mặc định (.mp3)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx              # Thanh điều hướng 5 tab chính
│   │   │   └── Footer.tsx              # Chân trang thông tin liên hệ
│   │   ├── home/
│   │   │   ├── HeroSection.tsx         # Quảng cáo mở đầu (CTA check auth -> /chinh-sua/new)
│   │   │   ├── FeaturesSection.tsx     # Tính năng của web
│   │   │   ├── CouplesCarousel.tsx     # List ngang các cặp đã tạo
│   │   │   ├── TrendingCarousel.tsx    # List ngang các mẫu thịnh hành
│   │   │   ├── WhyChooseUs.tsx         # Tại sao nên chọn website này
│   │   │   ├── HowItWorks.tsx          # Sơ đồ 4 bước thực hiện
│   │   │   ├── FaqSection.tsx          # Câu hỏi thường gặp
│   │   │   └── ContactSection.tsx      # Thông tin & form liên hệ
│   │   ├── templates/
│   │   │   ├── TemplateCard.tsx        # Card mẫu thiệp (kèm 2 nút: Xem trước & Tạo thiệp)
│   │   │   └── PreviewModal.tsx        # Modal xem trước giao diện Desktop/Mobile
│   │   ├── editor/                     # Các component của Trình chỉnh sửa (/chinh-sua/new)
│   │   │   ├── EditorTreeSidebar.tsx   # Cây sơ đồ công cụ bên trái (3 nhánh Cha)
│   │   │   ├── FontPicker.tsx          # Bộ chọn Font chữ Việt hóa kèm xem trước kiểu chữ
│   │   │   ├── GateEditorForm.tsx      # Form Cha 1: Thiết kế Phần mở thiệp
│   │   │   ├── FixedBlocksForm.tsx     # Form Cha 2: 5 Khối Menu cố định
│   │   │   ├── CustomBlockForm.tsx     # Form Cha 2: Thêm/Xóa & chỉnh sửa Khối tùy chọn
│   │   │   └── GlobalThemeForm.tsx     # Form Cha 3: Giao diện web & hiệu ứng toàn trang
│   │   └── common/
│   │       ├── GlobalEffectsLayer.tsx  # Hiệu ứng cánh hoa / trái tim / kim tuyến toàn trang
│   │       └── InvitationGate.tsx      # Component hiển thị Gate mở thiệp thực tế
│   ├── wedding-themes/                 # Các component render giao diện thiệp mời thực tế
│   │   ├── RomanticPinkTheme.tsx       # Giao diện Hồng Pastel lãng mạn (M-130 / Elite VIP)
│   │   ├── LuxuryFloralTheme.tsx       # Giao diện Hoa Quý Phái (M-155)
│   │   └── MinimalistTheme.tsx         # Giao diện Tối Giản Tinh Khôi (M-101)
│   ├── pages/
│   │   ├── HomePage.tsx                # Tab 1: Trang chủ
│   │   ├── CouplesPage.tsx             # Tab 2: Cặp đôi đã tạo
│   │   ├── TemplatesPage.tsx           # Tab 3: Kho giao diện (VIP & Miễn phí)
│   │   ├── PricingPage.tsx             # Tab 4: Bảng giá 3 gói + Bảng so sánh
│   │   ├── AuthPage.tsx                # Tab 5: Đăng nhập / Đăng ký (hỗ trợ ?redirect=)
│   │   ├── DashboardPage.tsx           # Quản lý danh sách thiệp & khách mời
│   │   ├── WeddingEditorPage.tsx       # Trình tạo & chỉnh sửa thiệp (/#/chinh-sua/new & :id)
│   │   └── PublicWeddingPage.tsx       # Trang thiệp cưới công khai (/#/thiep/:slug)
│   ├── lib/
│   │   ├── supabase.ts                 # Khởi tạo Supabase Client
│   │   ├── vietnameseFonts.ts          # Danh sách & cấu hình các Font Việt hóa import sẵn
│   │   └── seedData.ts                 # Dữ liệu mẫu fallback (Mẫu thiệp & Cặp đôi mẫu)
│   ├── types/
│   │   └── database.ts                 # TypeScript interfaces
│   ├── App.tsx                         # Cấu hình HashRouter & Routes
│   └── main.tsx
├── index.html                          # Import sẵn Google Fonts Việt hóa
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 8. LỘ TRÌNH VIBE CODING THEO TỪNG BƯỚC (IMPLEMENTATION ROADMAP)

Bạn có thể copy lần lượt từng giai đoạn dưới đây để yêu cầu AI lập trình từng phần chắc chắn, tránh lỗi:

* **Giai đoạn 1 — Khởi tạo dự án, Font Việt hóa & Design System:**
  > *"Dựa vào file `spec.md`, hãy khởi tạo dự án React + Vite + TypeScript + Tailwind CSS với bảng màu hồng lãng mạn (`#FFF9FA`, `#FFF0F3`, `#E11D48`), import sẵn bộ Google Fonts Việt hóa (`Dancing Script`, `Great Vibes`, `Charm`, `Playfair Display`, `Cormorant Garamond`, `Lora`, `Philosopher`, `Be Vietnam Pro`, `Montserrat`, `Quicksand`) trong `index.html`, cấu hình `HashRouter` (gồm cả route `/chinh-sua/new` và `/chinh-sua/:id`), tạo `seedData.ts` và xây dựng `Navbar` 5 tab + `Footer`."*

* **Giai đoạn 2 — Xây dựng Trang chủ, Luồng Auth Redirect & 3 Tab Công khai:**
  > *"Xây dựng hoàn chỉnh Tab `Trang chủ` (8 phân khu), Tab `Cặp đôi đã tạo`, Tab `Kho giao diện` (2 khu VIP và Miễn phí), Tab `Bảng giá` (3 gói + bảng so sánh) và Tab `Đăng nhập`. Đảm bảo khi bấm 'Tạo thiệp miễn phí ngay' hoặc 'Tạo thiệp': nếu đã đăng nhập thì chuyển thẳng tới `/#/chinh-sua/new`, nếu chưa đăng nhập thì chuyển tới `/#/dang-nhap?redirect=/chinh-sua/new` và tự động mở `/#/chinh-sua/new` ngay sau khi đăng nhập thành công."*

* **Giai đoạn 3 — Xây dựng Trình Tạo & Chỉnh Sửa Thiệp (`/#/chinh-sua/new`):**
  > *"Xây dựng trang `WeddingEditorPage` (`/chinh-sua/new`) với bố cục 3 cột: Cột ngoài cùng bên trái là Cây sơ đồ công cụ gồm 3 nhánh Cha (Cha 1: Phần mở thiệp thiết kế Gate; Cha 2: Khối Menu gồm 5 khối cố định là Thông tin cơ bản, Câu chuyện, Sự kiện cưới, Album và Video, Mừng cưới QR kèm tính năng Thêm khối tùy chọn và Xóa khối; Cha 3: Giao diện web chỉnh hiệu ứng chung toàn page); Cột giữa là Form nhập liệu tích hợp component `FontPicker` cho phép chọn font Việt hóa ở mọi phần nhập text; Cột bên phải là Live Preview thời gian thực."*

* **Giai đoạn 4 — Xây dựng Trang Thiệp Cưới Công Khai (`/#/thiep/:slug`) & Quản lý:**
  > *"Xây dựng trang thiệp cưới công khai hiển thị đầy đủ màn hình Gate mở thiệp, hiệu ứng toàn trang, font chữ tùy chỉnh, lời mời cá nhân hóa qua query `?to=`, 5 khối nội dung chính, các khối tùy chọn, Sổ lưu bút, Hộp mừng cưới QR và Modal xác nhận tham dự (RSVP). Kết nối lưu/tải dữ liệu với Supabase."*

* **Giai đoạn 5 — Tối ưu & Deploy GitHub Pages:**
  > *"Kiểm tra responsive trên mobile, thêm file `.github/workflows/deploy.yml` để tự động deploy lên GitHub Pages và hướng dẫn cấu hình biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`."*