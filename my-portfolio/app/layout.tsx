import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Nguyễn Quốc Dũng | Software Developer",
  description:
    "Portfolio của Nguyễn Quốc Dũng, software developer: React, Next.js, Express và Task Manager | ứng dụng quản lý công việc nhóm theo thời gian thực.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={geistSans.variable}
    >
      <body>{children}</body>
    </html>
  );
}
