# Song: Journal & Tasks (Sakanano)

**Dự án nhóm · Ứng dụng nhật ký và quản lý việc cá nhân**

Song là tên sản phẩm trong tài liệu App Store của dự án Sakanano. Ứng dụng cho phép ghi nhanh suy nghĩ trong giao diện kiểu trò chuyện, đính kèm ảnh hoặc ghi âm, rồi chuyển ghi chú thành việc cần làm và lên lịch thực hiện. Bản mobile lưu nhật ký trên thiết bị.

## Nội dung cho thẻ portfolio

- **Tên hiển thị:** Song: Journal & Tasks
- **Danh mục:** Mobile
- **VI:** Ứng dụng nhật ký lưu trên thiết bị, cho phép ghi chú bằng văn bản, ảnh hoặc ghi âm và chuyển ghi chú thành việc cần làm.
- **EN:** A local-first journal app for capturing text, photos, and voice notes and turning them into scheduled tasks.
- **Stack đề xuất:** React Native, Expo, TypeScript, WatermelonDB
- **Liên kết:** [Song trên App Store](https://apps.apple.com/app/id6767785630) theo cấu hình repo native.

## Tính năng

- **Journal:** Ghi chép theo dòng thời gian, đính kèm ảnh và ghi âm, gắn nhãn, ghim hoặc gộp ghi chú.
- **Quests:** Quản lý việc từ backlog đến các mục đang làm, sắp tới và đã hoàn thành. Người dùng có thể đặt lịch theo các khung giờ tùy chỉnh và xem công việc trong chế độ Focus.
- **Ghi nhanh và xử lý sau:** Ghi nội dung trước, sau đó chuyển ghi chú cần hành động thành việc có lịch thực hiện.

## Đóng góp của Nguyễn Quốc Dũng

Đối chiếu theo lịch sử Git của repo `sakanano.native`.

| Phần | Công việc |
| --- | --- |
| Journal | Phát triển luồng tạo và gắn nhãn, gộp ghi chú, hiển thị liên kết bấm được trong nhật ký, việc cần làm và ghi chú tiến độ. |
| Quests | Phát triển giao diện backlog, việc sắp tới và chi tiết việc. Bổ sung cấu hình khung giờ tùy chỉnh và tham gia triển khai Focus List trên nhánh macOS. |
| Kiểm thử | Viết test cho nghiệp vụ Journal và Quests, luồng gộp ghi chú, xử lý URL và chuyển đổi dữ liệu WatermelonDB từ schema v10 lên v11. |

**Câu ngắn cho portfolio**

- **VI:** Mình phát triển tính năng gộp và gắn nhãn ghi chú, lên lịch công việc theo khung giờ tùy chỉnh và viết test cho các luồng dữ liệu.
- **EN:** I built note merging, note labeling, and custom task scheduling, and wrote tests for data migrations and core workflows.

## Kiến trúc trong các repo liên quan

| Repo | Vai trò |
| --- | --- |
| `sakanano.native` | Ứng dụng React Native với Expo Router, TypeScript và WatermelonDB. Logic Journal, Quests và dữ liệu tách khỏi component giao diện. |
| `sakanano.web` | Mã nguồn companion với Vue 3, Vite, Pinia và Dexie. Repo cũng có ứng dụng Electron với SQLite cho desktop. |
| `id-nlp` | Repo liên quan chứa bộ phân tích tiếng Việt theo quy tắc, với các gói trích xuất thời gian và nhận diện hành động. |

Phạm vi mô tả đóng góp cá nhân dựa trên repo native. Các repo companion và NLP cung cấp bối cảnh kỹ thuật của dự án.

## Bằng chứng trong mã nguồn

- Định vị sản phẩm và tên hiển thị: `sakanano.native/docs/context/marketing/1.0.2/app-store-copy.md`.
- Journal: `8f4a116a` (gắn nhãn), `ae7aa4f9` (gộp ghi chú), `c9551c10` (liên kết).
- Quests: `1d64377a` (khung giờ tùy chỉnh), `29c3875d` (giao diện Focus trên nhánh macOS).
- Migration: `11ed3577` (bộ kiểm thử schema v10 lên v11).
