# Plan — Portfolio Orbit Robot (không dùng dịch vụ trả phí)

> Trạng thái: **Đã chỉnh theo yêu cầu làm miễn phí; chưa triển kh   ai giao diện.**
> Phạm vi: trang chủ / trong dự án Next.js hiện có. Không gọi API tạo ảnh/video, không mua credit, không cần cài CLI ngoài dự án.

## 1. Mục tiêu

Làm portfolio cho **Nguyễn Quốc Dũng** theo concept phòng lab sci-fi thu nhỏ. Một robot dev đứng ở tâm; khi cuộn trang, góc nhìn xoay quanh robot và lần lượt đưa 6 trạm nội dung ra phía trước. Nội dung, nút và link là HTML thật, có thể đọc và bấm được.

Hiệu ứng được dựng bằng DOM, CSS 3D transforms và một đoạn JavaScript điều khiển theo vị trí cuộn. Đây là mô hình 3D cách điệu bằng mã, **không phải video AI hay mô hình 3D photorealistic**. Không hứa chuyển động camera xuyên qua các phòng hoặc chi tiết tự sinh như pipeline video cũ.

## 2. Quyết định thiết kế và chi phí

| Hạng mục | Quyết định |
|---|---|
| Art direction | Sci-fi lab diorama, blueprint grid, cyan/amber, hình khối rõ và ít chi tiết |
| Chuyển động | 6 trạm đặt trên một vòng quanh robot, cách nhau 60°; cuộn trang xoay vòng để trạm hiện tại hướng về người xem |
| Công nghệ | Next.js 16/React đang có, CSS perspective + transform-style preserve-3d, SVG/CSS tự dựng |
| Asset | Một robot duy nhất bằng HTML/CSS/SVG, dùng xuyên suốt; icon và họa tiết tự vẽ bằng SVG/CSS trong repo |
| Mobile | Cùng nội dung; bố cục gọn hơn, giảm chiều sâu/hiệu ứng để dễ đọc và cuộn mượt |
| Chi phí bắt buộc | **$0** cho việc dựng và chạy trên máy; không có phí theo lượt cuộn hoặc lượt xem |

Không dùng Monid, Higgsfield, Seedance, image_gen, video clip, ffmpeg hay credit. Không thêm thư viện 3D hoặc CDN nếu CSS/SVG đáp ứng được prototype. Nếu sau này chọn domain riêng hoặc dịch vụ hosting có phí, đó là quyết định riêng và phải báo trước; chúng không nằm trong plan này.

## 3. Hình ảnh và nội dung

**Palette**

| Vai trò | Màu |
|---|---|
| Nền navy | #0A1628 |
| Cyan chính | #4FC3F7 |
| Amber nhấn/CTA | #FFB74D |
| Chữ sáng | #E8EEF7 |
| Panel | #1B2E4A |
| Teal phụ | #5EEAD4 |

Robot có thân trắng/xám, mắt amber và laptop. Robot là **một phần tử duy nhất ở tâm**, nên không bị thay đổi ngoại hình giữa các trạm. Chữ, nhãn kỹ năng, tên dự án và CTA được render bằng HTML, không vẽ thành ảnh.

Nội dung lấy từ [docs/plans/info.md](./info.md). Trước khi hoàn thiện copy, đối chiếu lại tên trường/ngành và mô tả công nghệ với chủ portfolio. Không tự bịa dự án thứ hai: phần “Realtime collaboration” là một tính năng của **Task Manager**.

| # | id | Trạm / vật thể minh họa | Nội dung chính | Link |
|---|---|---|---|---|
| 1 | intro | Bàn làm việc, robot và màn hình code cách điệu | Nguyễn Quốc Dũng · Software developer | — |
| 2 | skills | Ba kệ Frontend / Backend / Database | React, Next.js, Vue; Express; PostgreSQL, MySQL, MongoDB | — |
| 3 | taskmgr | Bảng task và các thẻ kéo thả | Task Manager: quản lý dự án và công việc nhóm | Demo, repo FE, repo BE |
| 4 | realtime | Bình luận, thông báo và avatar quanh cùng bảng task | Tính năng cộng tác thời gian thực của Task Manager | Repo BE hoặc quay về trạm dự án |
| 5 | journey | Góc học tập/campus cách điệu | Học Kỹ thuật phần mềm tại Đại học Bách khoa Đà Nẵng | — |
| 6 | contact | Cửa lab mở và robot hướng về phía trước | Lời mời hợp tác, lời kết | GitHub; email chỉ thêm khi có địa chỉ chính xác |

Link đã có trong nguồn nội dung:

- Demo: <https://task-manager-tau-tawny.vercel.app/>
- Repo FE: <https://github.com/QuocDung23/Task-Manager-FE>
- Repo BE: <https://github.com/QuocDung23/Manager-Task>

Kiểm tra các link còn hoạt động trước khi ship. CTA GitHub có thể trỏ tới profile QuocDung23 sau khi xác minh; không đặt địa chỉ email giả.

## 4. Cách dựng hiệu ứng cuộn

1. Tạo một **stage sticky** cao một viewport. Đặt robot ở tâm và 6 trạm quanh một vòng 3D. Mỗi trạm có góc 0°, 60°, …, 300°, dùng cùng bán kính và phối cảnh.
2. Mỗi trạm tương ứng với một section HTML trong luồng trang, khoảng một viewport chiều cao. Nội dung text và link nằm ở lớp phía trước stage, không bị biến thành texture hay ảnh.
3. Đọc tiến độ cuộn giữa tâm section đầu và tâm section cuối, giới hạn trong 0…5. Góc vòng = -60° × tiến độ; dùng requestAnimationFrame và cập nhật **một CSS custom property** cho transform. Mốc 0…5 đưa 6 trạm lần lượt ra chính diện; không cần quay thêm 60° về trạm đầu sau CTA.
4. Chỉ dùng transform và opacity cho chuyển động chính. Không dựng lại React tree trên mỗi pixel cuộn. Nội dung section đang hoạt động được xác định từ cùng tiến độ, tránh lệch giữa trạm và copy.
5. Robot và các trạm là một mô hình thống nhất; khoảng cách, mặt trước/sau và lớp che được kiểm tra ở các góc trung gian. Nếu CSS 3D không tạo được cảm giác orbit rõ ở prototype 2 trạm, điều chỉnh hình khối/góc/bán kính trước khi vẽ cả 6 trạm.

Hiệu ứng “xoay camera” là cảm giác thị giác tạo bởi xoay thế giới quanh robot trong phối cảnh CSS. Chuyển cảnh không cần clip nối, tải video hoặc kiểm tra seam.

## 5. Responsive và accessibility

- Desktop: stage sticky, vòng 3D đầy đủ; chữ và nút nằm ở vùng đọc rõ, không che robot.
- Mobile: giảm bán kính và chi tiết nền; ưu tiên chữ, nút và section cao tự nhiên khi nội dung dài. Nếu phối cảnh 3D làm trạm quá nhỏ, dùng phiên bản 2D của cùng trạm trên màn hình hẹp, vẫn đồng bộ với section đang xem.
- prefers-reduced-motion: bỏ xoay liên tục; chuyển trạm tức thì hoặc hiển thị layout section tĩnh.
- HTML vẫn đọc được khi JavaScript chưa chạy; link có thể dùng bằng bàn phím, có focus rõ, nhãn dễ hiểu và độ tương phản đủ đọc.
- Hình robot/trạm chỉ để trang trí đặt aria-hidden; heading, mô tả và link là nội dung semantic thật.

## 6. Các bước triển khai

1. **Prototype 2 trạm:** dựng robot, một trạm intro và một trạm skills; kiểm tra quỹ đạo 60°, cảm giác chiều sâu và độ mượt trên desktop/mobile.
2. **Hoàn thiện hệ hình ảnh:** thêm 4 trạm còn lại bằng cùng bộ hình khối, màu, ánh sáng và tỉ lệ; giữ một robot duy nhất.
3. **Nội dung và link:** viết body ngắn, tag và CTA; gắn đủ 3 link ở Task Manager từ dữ liệu trong info.md. Tính năng realtime được ghi rõ thuộc cùng dự án.
4. **Tích hợp Next.js:** thay trang mẫu ở app/page.tsx; đặt phần điều khiển scroll trong client component, CSS trong file phù hợp; cập nhật title/description và ngôn ngữ trang ở app/layout.tsx.
5. **Responsive + reduced motion:** đảm bảo trải nghiệm có nội dung đầy đủ trên phone và khi tắt chuyển động.
6. **QA:** chạy lint/build; kiểm tra 6 mốc và các góc ở giữa, cuộn lên/xuống, click/keyboard cho mọi link, kích thước phone, reduced motion và console. Đối chiếu link live trước khi hoàn tất.

## 7. Điều kiện hoàn thành

- Cuộn qua 6 section thì lần lượt thấy đủ 6 trạm; robot giữ nguyên ngoại hình và ở tâm.
- Không có hình/video từ dịch vụ tạo sinh trả phí và không có lệnh yêu cầu credit, API key hay payment.
- Demo, FE repo, BE repo bấm được tại trạm dự án; CTA cuối không dẫn tới địa chỉ giả.
- Chữ đọc rõ, có thể dùng bằng bàn phím, và nội dung vẫn hiện khi giảm chuyển động hoặc JavaScript tải chậm.
- Desktop và phone không bị tràn, giật do scroll handler, hoặc che nút tương tác.
- npm run lint và npm run build chạy thành công.
