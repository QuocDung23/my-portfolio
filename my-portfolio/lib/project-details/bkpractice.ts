import type { ProjectDetail } from "./types";

export const bkpractice: ProjectDetail = {
  name: "BKPractice",
  ownership: "team",
  mark: "BK",
  repositories: {
    Web: "DuongPham-Barca/BKPratice-frontend",
    Mobile: "QuocDung23/BKPractice-mobile",
    Backend: "DuongPham-Barca/BKPractice-backend",
  },
  backend: ["NestJS", "TypeORM", "PostgreSQL", "RabbitMQ", "Docker"],
  platforms: [
    {
      id: "bkpractice",
      category: "Web",
      video: "/demos/bkpractice-demo.mp4",
      vi: "Nền tảng luyện lập trình trên trình duyệt với trình soạn thảo mã nguồn, chấm bài tự động và bảng xếp hạng.",
      en: "A browser-based coding practice platform with a code editor, automated judging, and leaderboards.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS"],
      liveUrl: "https://bkpractice.duckdns.org/",
      note: {
        text: {
          vi: "Bản web dành cho DUT nên bạn cần tài khoản được cấp để đăng nhập.",
          en: "The web app is built for DUT and requires an assigned account.",
        },
        emailLabel: {
          vi: "Gửi email xin tài khoản demo",
          en: "Email me for a demo account",
        },
      },
      technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query"],
      role: "Frontend & Backend",
      problem: {
        vi: "Một lời giải có thể đúng với dữ liệu mẫu nhưng vẫn sai ở những trường hợp khác. Sinh viên cần phản hồi sau mỗi lần nộp bài, còn giảng viên cần nắm tiến độ của cả lớp.",
        en: "A solution can pass the sample cases and still fail other tests. Students need feedback on each submission, while instructors need a view of the whole class’s progress.",
      },
      goal: {
        vi: "Giúp sinh viên dựa vào kết quả chấm tự động để sửa và thử lại ngay trên trình duyệt. Giảng viên có thể theo dõi cả lớp qua báo cáo của từng khóa học.",
        en: "Let students use automated feedback to revise and resubmit their code in the browser. Give instructors a progress report for each course.",
      },
      features: {
        vi: [
          "Sinh viên có thể nộp lời giải bằng C, C++, Java hoặc Python và xem kết quả sau mỗi lần nộp.",
          "Giảng viên quản lý khóa học, soạn bài trắc nghiệm từ ngân hàng câu hỏi và xem báo cáo tiến độ.",
          "Quản trị viên quản lý tài khoản người dùng và nội dung trên nền tảng.",
        ],
        en: [
          "Students can submit solutions in C, C++, Java or Python and review the results of each attempt.",
          "Instructors manage courses, build quizzes from a question bank and review progress reports.",
          "Administrators manage user accounts and content across the platform.",
        ],
      },
    },
    {
      id: "bkpractice-ios",
      category: "Mobile",
      video: "/demos/bkpractice-ios.mp4",
      note: {
        text: {
          vi: "Ứng dụng iOS hiện ở giai đoạn thử nghiệm, chưa phát hành trên App Store.",
          en: "The iOS app is available as a preview only and isn’t on the App Store yet.",
        },
        emailLabel: {
          vi: "Gửi email để dùng thử",
          en: "Email me to try the preview",
        },
      },
      vi: "Ứng dụng iOS để học theo khóa, làm bài trắc nghiệm, xem kết quả chấm bài và theo dõi chuỗi ngày học.",
      en: "An iOS app for following courses, taking quizzes, reviewing submission results, and tracking learning streaks.",
      stack: ["React Native", "Expo", "TypeScript", "NestJS"],
      technologies: ["React Native", "Expo Router", "TypeScript", "NativeWind", "TanStack Query", "Zustand"],
      role: "Mobile & Backend",
      problem: {
        vi: "Sau khi rời máy tính, sinh viên vẫn có thể muốn xem kết quả bài vừa nộp hoặc tranh thủ ôn bài.",
        en: "Students usually write and submit code on a computer. They may be away from it when they want to check a result or revisit a lesson.",
      },
      goal: {
        vi: "Giúp sinh viên học tiếp trên iPhone và duy trì chuỗi ngày học khi chuyển giữa web và ứng dụng.",
        en: "Let students keep studying on their iPhone and maintain a single learning streak across the web and iOS apps.",
      },
      features: {
        vi: [
          "Đọc bài học và làm bài trắc nghiệm theo từng khóa ngay trên iPhone.",
          "Xem kết quả chấm bài trên điện thoại sau khi nộp code trên web.",
          "Xem thứ hạng và mở lịch hoạt động để biết mình đã học liên tục bao nhiêu ngày.",
        ],
        en: [
          "Read lessons and take quizzes for each course on iPhone.",
          "Check the results of code submitted on the web.",
          "Check your rank on the leaderboard and see your learning streak on the activity calendar.",
        ],
      },
    },
  ],
  architecture: {
    clients: [
      { category: "Web", label: "Web" },
      { category: "Mobile", label: "iOS" },
    ],
    gateway: "API Gateway",
    service: "NestJS microservices",
    modules: ["Identity", "Learning", "Submission", "Judge", "Community"],
    overview: {
      vi: "BKPractice dùng mô hình client-server. Bản web và ứng dụng iOS dùng chung một API Gateway được tổ chức theo kiến trúc phân lớp (Layered Architecture). Phía sau Gateway, nhóm chia backend thành 5 microservice theo nghiệp vụ.",
      en: "BKPractice uses a client-server model. The web and iOS apps share an API Gateway built with a layered architecture. Behind the gateway, we split the backend into five microservices by business domain.",
    },
    core: {
      vi: "Learning và Judge cùng dùng Hexagonal Architecture. Với Learning, nhóm áp dụng Domain-Driven Design để mô hình hóa khóa học. Judge tổ chức các bước chấm bài thành một pipeline với bộ chạy riêng cho từng ngôn ngữ. Nhóm áp dụng Clean Architecture cho Submission và một số luồng nghiệp vụ trong Identity và Community.",
      en: "Learning and Judge both use hexagonal architecture. In Learning, we use domain-driven design to model courses. Judge runs submissions through a grading pipeline with a separate runner for each language. We use Clean Architecture for Submission and for selected workflows in Identity and Community.",
    },
  },
};
