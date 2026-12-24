# Quy ước dự án Đặt phòng họp

Tham khảo bố cục giao diện tại `docs/design/rooms.png` và `docs/design/my-bookings.png`.

## Các quyết định bắt buộc (kiểm được trên web)

1. **Màu chủ đạo `#b3121b`**: Dùng màu `#b3121b` cho nút chính (như `Đặt phòng`, `Đặt phòng này`), tên app `Đặt phòng họp` trên thanh điều hướng, và gạch chân/tô màu mục điều hướng đang chọn.
2. **Thanh điều hướng 3 màn**: Thanh trên cùng gồm tên app `Đặt phòng họp` và 3 mục chuyển màn: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. Mục đang mở được gạch chân màu `#b3121b`.
3. **Định dạng ngày**: Hiển thị ngày cho người dùng theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`). Trong dữ liệu API và CSDL (`bookings.date`) vẫn giữ `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Trình bày dạng thẻ**: Danh sách phòng họp và danh sách lịch đặt trên mọi màn hình đều trình bày bằng thẻ (card), không dùng bảng (`<table>`).
5. **Màn "Phòng họp" (`docs/design/rooms.png`)**: Có chọn ngày xem lịch (mặc định `14/12/2026` hoặc ngày hiện tại có dữ liệu); mỗi thẻ phòng hiện tên phòng, `Sức chứa: X người`, các khung giờ đã đặt (`HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` để chuyển sang đặt phòng với phòng đó được chọn sẵn.
6. **Không thêm, sửa, xóa phòng**: Giao diện và API không có chức năng tạo mới, chỉnh sửa hay xóa phòng họp.
7. **Màn "Lịch của tôi" (`docs/design/my-bookings.png`)**: Chỉ hiển thị lịch của `Nam`. Mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`), và nút `Hủy lịch` (chỉ hiện với lịch `Đã đặt`).
8. **Hủy lịch đổi trạng thái, không xóa dòng**: Bấm hủy lịch sẽ cập nhật trạng thái bản ghi thành `Đã hủy` trong CSDL (không `DELETE`), giữ lại thẻ với nhãn `Đã hủy` ở `Lịch của tôi`, và không tính là lịch đang chiếm giờ ở màn `Phòng họp` hay khi kiểm tra trùng giờ đặt mới.
9. **Xác nhận trước khi hủy**: Khi bấm `Hủy lịch`, phải hỏi xác nhận trước khi gửi yêu cầu hủy; nếu người dùng không đồng ý thì giữ nguyên trạng thái `Đã đặt`.
10. **Tiếng Việt và một người dùng thử**: Toàn bộ giao diện và thông báo lỗi/thành công dùng tiếng Việt. Không làm đăng nhập; người dùng mặc định là `Nam`.
11. **Không chép dữ liệu giả từ mockup**: Không chép dữ liệu minh họa trong ảnh thiết kế (như lịch `"Ôn tập sprint"`) vào code hay CSDL; chỉ hiển thị dữ liệu thật từ API/CSDL.
