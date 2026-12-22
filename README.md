# Hộp Quà Giáng Sinh ASCII (Website)

Trang web tương tác hoàn toàn độc lập (HTML + CSS + JavaScript thuần, không cần cài thêm thư viện hay build).

## Tính năng
- **Bước 1 — Nhập tên:** Màn hình chào hỏi với ô nhập tên (để trống sẽ mặc định là `"bạn"`). Hỗ trợ truyền sẵn tên qua URL: `?name=Minh`.
- **Bước 2 — Mở hộp quà ASCII (`15×29`):** Dòng chữ **`"bạn mở thử mở ra đi"`**, không hiện thanh tiến độ nứt. Nhấn/chạm 15 lần để hộp rung mạnh dần, nứt dần qua 14 bước (ánh sáng vàng ló ra) và hiện **`"Cố lên, gần được rồi"`** ở lần thứ **7**.
- **Bước 3 — Cutscene cây thông `27×57`:** Hộp quà nổ tung ra cây thông lớn gấp ~2 lần mọc từ ký tự bàn phím, **62 bông tuyết** rơi (mật độ tăng ~25%), giai điệu hộp nhạc *We Wish You a Merry Christmas* (Web Audio API), lời chúc **`Chúc (tên) một mùa giáng sinh vui vẻ, bình an và hạnh phúc <3`** và dòng lời bài hát nhỏ đồng bộ ngay bên dưới.
- Nút **Sáng/Tối**, **Âm thanh: Bật/Tắt**, **Sao chép link** (gửi cho bạn bè) và **Chơi lại**.

## Cách chạy trên máy tính
Cách 1: Mở trực tiếp tệp `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox).

Cách 2: Chạy bằng máy chủ tĩnh cục bộ:
```bash
python3 -m http.server 8080
```
Sau đó mở `http://localhost:8080` trên trình duyệt.

## Cách đưa lên mạng (miễn phí)
- **Netlify Drop:** Kéo thả cả thư mục `christmas-gift-web` lên [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages:** Đẩy thư mục lên kho GitHub, vào **Settings → Pages** và chọn nhánh `main`.
- **Vercel:** Nhập kho GitHub hoặc chạy `npx vercel` trong thư mục này.
