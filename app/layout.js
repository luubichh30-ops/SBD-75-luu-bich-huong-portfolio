import { Be_Vietnam_Pro, Big_Shoulders, Dancing_Script, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ViewportReveal from "@/components/ViewportReveal";
import TransitionProvider from "@/components/TransitionProvider";
import ReadingProgress from "@/components/ReadingProgress";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-display"
});

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono"
});

const script = Dancing_Script({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-script"
});

export const metadata = {
  title: {
    default: "Portfolio — Lưu Bích Hương",
    template: "%s — Lưu Bích Hương"
  },
  description:
    "Portfolio kỹ thuật số môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo của Lưu Bích Hương — sinh viên ngành Khoa học quản lý, Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội."
};

export const viewport = {
  themeColor: "#f4f2ee",
  colorScheme: "light"
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="vi"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${script.variable}`}
      suppressHydrationWarning
    >
      <body id="top" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('reveal-ready');try{var t=localStorage.getItem('lbhuong_theme');if(t==='dark'||t==='light'||t==='pastel'){document.documentElement.dataset.theme=t;}}catch(e){}"
          }}
        />
        <a className="skip-link" href="#main-content">
          Bỏ qua đến nội dung chính
        </a>

        {/* Lớp nền chuyển sắc giấy ấm dịu nhẹ theo section (chỉ animate opacity) */}
        <div className="bg-tint-stage" aria-hidden="true">
          <div className="bg-tint bg-tint-about" id="bg-tint-about" />
          <div className="bg-tint bg-tint-goals" id="bg-tint-goals" />
          <div className="bg-tint bg-tint-closing" id="bg-tint-closing" />
        </div>

        <TransitionProvider>
          <ReadingProgress />
          <CustomCursor />
          <SmoothScroll />
          <ViewportReveal />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
