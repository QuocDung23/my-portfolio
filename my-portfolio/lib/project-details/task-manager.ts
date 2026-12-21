import type { ProjectDetail } from "./types";

export const taskManager: ProjectDetail = {
  name: "Task Manager",
  ownership: "personal",
  mark: "✓",
  repositories: {
    Frontend: "QuocDung23/Task-Manager-FE",
    Backend: "QuocDung23/Manager-Task",
  },
  backend: ["Express", "TypeScript", "Socket.IO", "Prisma", "PostgreSQL", "Swagger"],
  platforms: [
    {
      id: "task-manager",
      category: "Web",
      video: "/demos/task-manager-smooth.mp4",
      liveUrl: "https://task-manager-tau-tawny.vercel.app/",
      vi: "Bảng Kanban cho nhóm làm việc cùng nhau. Khi một người di chuyển thẻ hoặc giao việc, cả nhóm thấy thay đổi ngay trên bảng.",
      en: "A shared Kanban board where teammates see cards move and assignments change in real time.",
      stack: ["React", "TypeScript", "Tailwind CSS"],
      technologies: ["React", "TypeScript", "Tailwind CSS", "dnd kit", "TanStack Query", "Zustand"],
      role: "Full-Stack Developer",
      problem: {
        vi: "Khi công việc được bàn ở nhiều nhóm chat, chỉ cần bỏ lỡ một tin nhắn bàn giao là khó biết ai đang phụ trách.",
        en: "When work is spread across several chats, missing a single handoff message can leave teammates unsure who’s responsible.",
      },
      goal: {
        vi: "Giúp cả nhóm nắm tiến độ trên một bảng chung. Mở từng thẻ là thấy ai đang phụ trách và nhóm vừa trao đổi những gì.",
        en: "Give the team one board to track progress, with the current assignee and latest discussion on each card.",
      },
      features: {
        vi: [
          "Kéo thẻ sang cột khác để đổi trạng thái hoặc kéo lên xuống trong cùng một cột để sắp xếp công việc.",
          "Chọn người phụ trách và gắn nhãn cho từng thẻ.",
          "Trao đổi ngay trên thẻ, xem lại lịch sử thay đổi và nhận thông báo khi có cập nhật.",
        ],
        en: [
          "Drag a card to another column to change its status, or move it up or down to reorder the list.",
          "Assign each card to a teammate and add labels to group related tasks.",
          "Comment on a card, review its activity history and get notified of updates.",
        ],
      },
    },
  ],
  architecture: {
    clients: [{ category: "Web", label: "React" }],
    gateway: "Express API + Socket.IO",
    service: "PostgreSQL",
    modules: ["Projects", "Boards", "Lists", "Tasks"],
    overview: {
      vi: "Giao diện React tải danh sách công việc và gửi các thay đổi qua API viết bằng Express. Ở phía máy chủ, Prisma xử lý các thao tác đọc và ghi dữ liệu trong PostgreSQL.",
      en: "The React client loads tasks and sends updates through an Express API. On the server, Prisma handles reads and writes to PostgreSQL.",
    },
    coreTitle: { vi: "Đồng bộ bảng.", en: "Live board updates." },
    core: {
      vi: "Mình dùng một phòng Socket.IO riêng cho mỗi bảng. Khi ai đó kéo thẻ sang cột khác hoặc đổi người phụ trách, mọi người đang xem bảng đều thấy thay đổi ngay mà không cần tải lại trang.",
      en: "I used a separate Socket.IO room for each board. When someone moves a card or reassigns a task, everyone viewing that board sees the change without refreshing the page.",
    },
  },
};
