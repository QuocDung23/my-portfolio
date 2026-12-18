# BKPractice

**Đồ án nhóm · Nền tảng học lập trình và chấm bài tự động · Web, Mobile, API**

BKPractice giúp sinh viên học lập trình theo khóa học, làm quiz, luyện giải bài tập và theo dõi tiến độ. Sinh viên nộp lời giải trên web để hệ thống chấm tự động. Trên mobile, sinh viên có thể đọc bài học, làm quiz, xem kết quả nộp bài và theo dõi hoạt động học tập.

## Nội dung cho thẻ dự án

- **Danh mục đề xuất** — Mobile
- **VI** — Ứng dụng học lập trình với bài học, quiz và bảng xếp hạng. Sinh viên có thể xem kết quả chấm bài nộp từ web và theo dõi chuỗi ngày học trên cả hai nền tảng.
- **EN** — A programming learning app with lessons, quizzes, and leaderboards. Students can review results from code submitted on the web and track their learning streak across both platforms.
- **Stack** — React Native, Expo, TypeScript, NestJS

## Chức năng chính

- **Web** — Sinh viên luyện giải bài lập trình, nộp code và xem kết quả chấm. Giảng viên quản lý khóa học, ngân hàng câu hỏi, quiz và xem báo cáo tiến độ. Quản trị viên quản lý người dùng và nội dung.
- **Mobile** — Sinh viên xem khóa học và bài học, làm quiz, xem kết quả nộp bài từ web, tra bảng xếp hạng và theo dõi chuỗi ngày học trên lịch hoạt động.
- **Chấm bài** — Judge chạy lời giải C, C++, Java và Python theo bộ test trong môi trường Docker. RabbitMQ chuyển yêu cầu và kết quả chấm giữa Submission và Judge.

## Đóng góp của Nguyễn Quốc Dũng

- **Backend** — Triển khai API quiz và ngân hàng câu hỏi dùng chung, cập nhật XP và xếp hạng khi làm quiz, bổ sung chuỗi ngày học và lịch hoạt động.
- **Mobile** — Phát triển luồng học và làm quiz, hiển thị kết quả bài lập trình đã nộp từ web, tích hợp chuỗi ngày học và lịch hoạt động.
- **Web** — Tích hợp chuỗi ngày học và lịch hoạt động đồng bộ với mobile, cập nhật báo cáo giảng viên và ghi nhớ khóa học đang chọn.

## Kiến trúc và công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Web | Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query |
| Mobile | React Native, Expo Router, TypeScript, NativeWind, TanStack Query, Zustand |
| Backend | NestJS, TypeORM, PostgreSQL, RabbitMQ, Docker |

Web và mobile gọi chung API Gateway. Backend chia thành các dịch vụ Identity, Learning, Submission, Judge và Community. Các dịch vụ có lưu dữ liệu sở hữu cơ sở dữ liệu PostgreSQL riêng.

## Mã nguồn

- [Mobile](https://github.com/QuocDung23/BKPractice-mobile)
- [Web](https://github.com/DuongPham-Barca/BKPratice-frontend)
- [Backend](https://github.com/DuongPham-Barca/BKPractice-backend)
