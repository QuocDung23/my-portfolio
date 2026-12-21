import type { ProjectDetail } from "./types";

export const song: ProjectDetail = {
  name: "Song: Journal & Tasks",
  ownership: "team",
  mark: "S",
  platforms: [
    {
      id: "song-ios",
      category: "Mobile",
      video: "/demos/song-ios.mp4",
      liveUrl: "https://apps.apple.com/app/id6767785630",
      note: {
        text: {
          vi: "Mình tham gia phát triển ứng dụng iOS của Song. Dự án không thuộc quyền sở hữu của mình nên mình không thể chia sẻ kho mã nguồn trên GitHub.",
          en: "I contributed to Song’s iOS app. I don’t own the project, so I can’t share its GitHub repository.",
        },
      },
      vi: "Ứng dụng nhật ký trên iOS cho phép ghi nhanh bằng chữ, ảnh hoặc giọng nói rồi chuyển ghi chú thành công việc đã lên lịch.",
      en: "An iOS journal for capturing text, photos and voice notes, then turning entries into scheduled tasks.",
      stack: ["React Native", "Expo", "TypeScript", "WatermelonDB"],
      technologies: ["React Native", "Expo Router", "TypeScript", "WatermelonDB", "SQLite"],
      role: "Mobile Developer",
      problem: {
        vi: "Đôi khi phải đến lúc đọc lại nhật ký hay nghe lại một đoạn ghi âm, bạn mới nhận ra có việc cần làm. Còn lúc ghi chú, bạn chỉ muốn ghi nhanh cho khỏi quên.",
        en: "Sometimes you only realize there’s something to do when you reread a journal entry or play back a voice note. In the moment, you just want to get the thought down.",
      },
      goal: {
        vi: "Giúp bạn ghi lại ý tưởng trước, rồi lên lịch ngay từ ghi chú gốc khi đã biết mình muốn làm gì.",
        en: "Let people jot down a thought now and turn the original note into a scheduled task when they’re ready.",
      },
      features: {
        vi: [
          "Viết nhật ký, đính kèm ảnh hoặc đoạn ghi âm và xem lại theo dòng thời gian.",
          "Gắn nhãn để dễ tìm, ghim ghi chú quan trọng hoặc gộp những ghi chú cùng chủ đề.",
          "Chọn một ghi chú để tạo việc cần làm, đặt khung giờ riêng và xem lại trong danh sách việc sắp tới.",
        ],
        en: [
          "Write entries, attach photos or voice recordings and revisit them on a timeline.",
          "Find notes by label, pin important entries or merge notes on the same topic.",
          "Turn a note into a task, set a custom time slot and see it in your upcoming tasks.",
        ],
      },
    },
  ],
  architecture: {
    clients: [{ category: "Mobile", label: "React Native · iOS" }],
    gateway: "Journal & Quests",
    service: "WatermelonDB",
    modules: ["SQLite on device"],
    overview: {
      vi: "Song lưu nhật ký ngay trên thiết bị bằng WatermelonDB và SQLite. Hai phần Journal và Quests xử lý ghi chú và công việc độc lập với giao diện React Native.",
      en: "Song stores journal entries on the device using WatermelonDB and SQLite. Journal and Quests handle notes and tasks separately from the React Native interface.",
    },
    coreTitle: { vi: "Đóng góp của mình.", en: "My contribution." },
    core: {
      vi: "Mình phụ trách tính năng gắn nhãn và gộp ghi chú trong Journal. Ở Quests, mình thêm tùy chọn đặt khung giờ cho từng công việc. Mình cũng viết kiểm thử cho quá trình chuyển dữ liệu từ schema v10 sang v11 của WatermelonDB.",
      en: "I built the tools for labeling and merging notes in Journal and added custom time slots for tasks in Quests. I also wrote tests to verify the WatermelonDB schema migration from version 10 to 11.",
    },
  },
};
