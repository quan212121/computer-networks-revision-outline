# Thiết kế: Website tự học Cơ sở dữ liệu

## Mục tiêu

Tạo một website học bằng tiếng Việt giúp người học tự phân tích và giải được các đề Cơ sở dữ liệu cùng dạng với ảnh đề đã cung cấp. Người học vừa đọc cách suy luận, vừa xem/viết cú pháp SQL, tự thử bài tập và mở gợi ý/đáp án khi cần.

## Người học và phạm vi

- Đối tượng: người mới học SQL, cần ôn thi thực hành.
- Hệ cú pháp: MySQL 8, ưu tiên các cú pháp có trong đề như `CURDATE()`, `DATEDIFF()`, `JOIN`, `GROUP BY`, `HAVING`, `NOT EXISTS`.
- Không thực thi truy vấn trong website và không cần cài MySQL để mở trang.
- Không thêm thư viện, framework, dịch vụ backend hoặc nội dung ngoài phạm vi bài thi.
- Nội dung phải giải thích lý do và cách chuyển sang đề tương tự; không chỉ đưa đáp án để học thuộc.

## Cấu trúc website

1. **Trang bắt đầu** (`index.html`): mục tiêu học và lộ trình các phần.
2. **Nền tảng** (`lessons/foundations.html`): bảng, dòng/cột, PK, FK, khóa ghép, kiểu dữ liệu và cách đọc lược đồ.
3. **Quy trình phân tích đề SQL** (`lessons/sql-method.html`): cột đầu ra → bảng nguồn → đường JOIN → điều kiện → nhóm/sắp xếp.
4. **Bài thư viện** (`lessons/library-sql.html`): tạo bảng `MuonTra`, sau đó giải lần lượt các câu a–h trong đề.
5. **Bài ERD siêu thị mini** (`lessons/supermarket-erd.html`): rút thực thể/thuộc tính/khóa, xác định lực lượng quan hệ và tách quan hệ N:N.
6. **Tra cứu nhanh** (`lessons/syntax-reference.html`): mẫu cú pháp và checklist tự rà lỗi trước khi nộp bài.

## Nhịp học của mỗi bài

- Nêu yêu cầu đề bằng ngôn ngữ đơn giản.
- Hỏi người học cần trả ra cột nào và dữ liệu nằm ở bảng nào.
- Hiện sơ đồ đường nối hoặc bảng liên quan.
- Có ô viết SQL để người học tự gõ câu trả lời trước khi xem đáp án.
- Có nút mở gợi ý theo từng bước.
- Có nút mở đáp án và giải thích từng phần cú pháp.
- Người học tự so sánh câu SQL của mình với lời giải; không tự phân tích/chấm câu SQL tự do.
- Kết thúc bằng một biến thể ngắn để kiểm tra khả năng áp dụng.

## Nội dung SQL thư viện

Giải thích và luyện:

- `CREATE TABLE`, kiểu dữ liệu, `NOT NULL`, PK đơn/ghép và FK.
- Lọc tên tác giả; tìm sách theo tác giả qua `JOIN`.
- Tìm bản sách quá hạn bằng trạng thái và ngày dự kiến trả.
- Đếm lượt mượn theo thể loại trong một khoảng ngày.
- Tính tiền phạt theo số ngày trễ.
- Dùng `NOT EXISTS` để tìm thể loại không có quyển đang mượn.
- Dùng `GROUP BY` và `HAVING COUNT(DISTINCT ...)` để tìm sách được cả hai độc giả mượn.
- Đếm và sắp xếp lượt mượn theo thể loại.

Tên bảng/cột bám theo ảnh đề: `TacGia`, `Sach`, `Quyen`, `MuonTra`, `DocGia`. Những chỗ ảnh không thể hiện rõ kiểu dữ liệu hoặc tên khóa sẽ được ghi là giả định và nhắc người học đối chiếu lược đồ đề thi.

## Nội dung ERD siêu thị

Mô hình dự kiến:

- `NhomHang 1:N MatHang`.
- `MatHang N:N Kho` thông qua `TonKho`, thuộc tính quan hệ là `SoLuongTon`.
- `KhachHang 1:N HoaDon`.
- `NhanVien 1:N HoaDon`.
- `HoaDon N:N MatHang` thông qua `ChiTietHoaDon`, lưu số lượng, giá bán và phần trăm khuyến mãi tại thời điểm giao dịch.

Website giải thích vì sao cần bảng trung gian, cách chọn PK/FK và cách chuyển ERD sang lược đồ quan hệ/`CREATE TABLE`.

## Hành vi và giao diện

- Điều hướng giữa các bài bằng thanh mục lục; trên màn hình nhỏ thành một hàng liên kết cuộn ngang gọn.
- Gợi ý, đáp án và giải thích đóng mặc định, mở theo yêu cầu.
- Ô viết SQL chỉ là scratchpad trong trang; không thực thi truy vấn và không lưu nội dung người học.
- Nút sao chép cho các đoạn SQL.
- Câu hỏi kiểm tra dạng lựa chọn ngắn có phản hồi đúng/sai và giải thích.
- Trang chỉ dùng tiếng Việt; giữ nguyên keyword SQL và tên cột theo đề.
- Code mẫu là nội dung học, không được chạy hoặc gửi tới dịch vụ bên ngoài.

## Kỹ thuật và giới hạn

- Website tĩnh, không framework và không dependency mới.
- Cấu trúc feature-based dự kiến:
  - `Database/index.html`: trang lộ trình.
  - `Database/lessons/*.html`: từng feature/bài học độc lập.
  - `Database/assets/styles/site.css`: giao diện dùng chung.
  - `Database/assets/scripts/site.js`: tương tác dùng chung, không chạy SQL và không lưu dữ liệu.
  - `Database/assets/scripts/features/quiz.js`: hàm chấm lựa chọn thuần, không phụ thuộc DOM.
  - `Database/tests/quiz.test.cjs`: kiểm thử hàm chấm lựa chọn bằng `node:test`, không thêm dependency.
- Mở `index.html` trực tiếp trong trình duyệt; dùng link tương đối và script thường để nội dung học hoạt động offline qua `file://`.
- Chưa tích hợp editor thực thi SQL; xác nhận đúng/sai chỉ áp dụng cho câu hỏi khái niệm/trắc nghiệm trong bài học.

## Tiêu chí nghiệm thu

- Người học mở được trang offline và chuyển qua lại giữa SQL, ERD và tra cứu cú pháp.
- Mỗi câu a–h có quy trình suy luận, đáp án MySQL 8 và giải thích `SELECT/FROM/JOIN/WHERE/GROUP BY/HAVING` tương ứng.
- Các nút gợi ý, lời giải, sao chép code và câu hỏi tự kiểm tra hoạt động.
- Sơ đồ ERD thể hiện đúng thực thể, cardinality và hai bảng nối N:N.
- Dùng được bằng bàn phím ở mức cơ bản, nội dung đọc được trên màn hình điện thoại.
- Kiểm thử trên trình duyệt không có lỗi JavaScript; không có truy vấn nào được thực thi.
