# Hiện trạng dự án — Portfolio Nguyễn Quốc Dũng

> Tổng hợp toàn bộ thông tin đang làm. Cập nhật: 31/10/2026.
> Nhánh: `feat/portfolio` (đã theo dõi `origin/feat/portfolio`).

## 1. Mục tiêu

Portfolio cá nhân một trang cho **Nguyễn Quốc Dũng**, concept "orbit world": khi cuộn, thế giới quanh tâm xoay và lần lượt đưa 5 trạm nội dung ra trước mắt. Hiệu ứng dựng bằng DOM + CSS 3D + JavaScript theo dõi vị trí cuộn — **không dùng dịch vụ tạo ảnh/video trả phí** (không Monid/Higgsfield/Seedance/ffmpeg/credit).

## 2. Thông tin chủ portfolio

- Họ tên: Nguyễn Quốc Dũng (sinh 2004, nam)
- Học: Kỹ thuật phần mềm — Đại học Bách khoa Đà Nẵng
- Vai trò: Software / Full-stack developer
- Liên hệ: nquocdung2302@gmail.com · facebook.com/dungproqt232 · github.com/QuocDung23
- Ảnh chân dung: `public/dung.jpg`

## 3. Kỹ năng

| Nhóm | Nội dung |
|---|---|
| Frontend | React, Next.js, Vue; TS, JS, HTML, CSS; Tailwind, Zustand |
| Backend | Express; TS, JS; Docker, Postman, Swagger, Prisma ORM |
| Database | PostgreSQL, MySQL, MongoDB |
| Tool | Git, Cursor |

## 4. Dự án cá nhân

**Task Manager** — web app quản lý dự án & công việc nhóm thời gian thực (kéo thả task, gán thành viên, bình luận, thông báo).
- FE: React, TS, Tailwind — https://github.com/QuocDung23/Task-Manager-FE
- BE: Express, TS, Swagger, Prisma ORM — https://github.com/QuocDung23/Manager-Task
- DB: PostgreSQL · Deploy: Render + Vercel
- Demo: https://task-manager-tau-tawny.vercel.app/

## 5. Tech stack dự án

- Next.js 16.4.0, React 19.3.0, TypeScript
- Tailwind CSS 4 (`@tailwindcss/turbopack`)
- ESLint 9 + `eslint-config-next`
- Font: Geist / Geist Mono (`next/font`)

## 6. Cấu trúc & trạng thái code

| File | Nội dung |
|---|---|
| `app/layout.tsx` | Metadata, lang `vi`, nạp font, CSS toàn cục |
| `app/page.tsx` | Nội dung 5 section (intro, tech, taskmgr, realtime, contact) + header/nav |
| `components/orbit-world.tsx` | Client component: đọc scroll, xoay `.orbit-ring` 72°/trạm, xử lý reduced-motion |
| `app/globals.css` | ~1442 dòng style cho orbit world, model 3D, responsive |
| `next.config.ts` | Cấu hình Next |
| `docs/plans/info.md` | Dữ liệu nguồn cá nhân (ảnh gốc của nội dung) |
| `docs/plans/scroll-world-plan.md` | Plan chi tiết concept orbit robot |

**5 trạm (mỗi trạm 72°):** intro (Profile) · tech (Tech & Skills) · taskmgr (Project) · realtime (Realtime) · contact (Contact).

Ghi chú: plan gốc thiết kế **6 trạm** (thêm `journey` — học tại Bách khoa). Bản code hiện tại gộp còn **5 trạm**; nội dung journey đã chuyển vào section `tech`.

## 7. Tính năng đã có

- Header với brand + nav neo (`#intro`, `#tech`, `#taskmgr`, `#contact`) + link GitHub.
- Section intro: ảnh chân dung, tiêu đề, lead, link Gmail/Facebook, 3 card "cách làm việc".
- Section tech: mô tả học vấn + 3 nhóm kỹ năng.
- Section taskmgr: 3 nút link (Demo, repo FE, repo BE).
- Section realtime: mô tả tính năng + link repo BE.
- Section contact: CTA GitHub + dòng kết.
- Scroll-driven orbit: cập nhật 1 CSS custom property `--orbit-angle`, dùng rAF (không re-render React), snap khi `prefers-reduced-motion`.
- Responsive desktop/mobile + `aria-hidden` cho phần trang trí.

## 8. Việc còn lại / chưa xong

- [ ] Chạy kiểm tra cuối: `npm run lint`, `npm run build` (chưa xác minh trong phiên này).
- [ ] Đối chiếu link live (demo, 2 repo) trước khi ship.
- [ ] Quyết định giữ 5 trạm hay khôi phục trạm `journey` theo plan (6 trạm, 60°).
- [ ] Test kỹ phone, keyboard/focus, reduced-motion, console.
- [ ] Xác minh lại tên trường/ngành với plan (`info.md` ghi "đại học bách khoa đà năng" — lỗi chính tả, code dùng "Đại học Bách khoa Đà Nẵng").

## 9. Git

- Nhánh: `feat/portfolio`
- Chưa commit (working tree): `app/globals.css`, `app/page.tsx`, `components/orbit-world.tsx`, `next.config.ts`, `docs/plans/`, `public/dung.jpg`
- Commit gần nhất: `65abc98 portfolio v0`
