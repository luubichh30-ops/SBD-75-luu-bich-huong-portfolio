import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "portfolio-db.json");
const TMP_FILE = path.join(os.tmpdir(), "bich-huong-portfolio-db.json");

const INITIAL_DATA = {
  projects: [
    {
      slug: "portfolio-so",
      index: "01",
      category: "Thiết kế & Web",
      year: "2026",
      title: "Portfolio Kỹ thuật số Cá nhân",
      summary:
        "Xây dựng website động lưu trữ bài tập môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo với Next.js, API Routes, hiệu ứng 3D Three.js và chuyển cảnh GSAP mượt mà.",
      theme: "vermilion",
      tools: ["Next.js", "API Routes", "Three.js", "GSAP"],
      process:
        "Bắt đầu từ bản phác thảo bố cục trên giấy, chọn bảng màu giấy ấm – mực đen – cam quýt, rồi chuyển sang kiến trúc web động có tìm kiếm, thả tim và đăng bài tập trực tiếp.",
      outcome:
        "Giúp giảng viên và bạn bè xem nhanh hồ sơ, tương tác trực tiếp với từng bài tập và để lại nhận xét ngay trên trang.",
      likes: 18,
      views: 42
    },
    {
      slug: "so-tay-cong-cu",
      index: "02",
      category: "Công cụ số",
      year: "2026",
      title: "Hệ thống Ghi chú & Quản lý Học tập",
      summary:
        "Xây dựng quy trình số hóa tài liệu, quản lý lịch học và cộng tác nhóm trực tuyến cho sinh viên ngành Khoa học quản lý.",
      theme: "obsidian",
      tools: ["Notion", "Markdown", "Google Workspace"],
      process:
        "Phân loại môn học theo học kỳ, tạo mẫu ghi chú Cornell rút gọn và thiết lập bảng theo dõi hạn nộp bài tập nhóm rõ ràng.",
      outcome:
        "Giảm thời gian tìm tài liệu trước kỳ thi và giúp nhóm thảo luận đồng bộ tiến độ làm việc hiệu quả hơn.",
      likes: 14,
      views: 31
    },
    {
      slug: "an-toan-thong-tin",
      index: "03",
      category: "Nghiên cứu",
      year: "2026",
      title: "Cẩm nang An toàn & Đạo đức Số",
      summary:
        "Bài tập nghiên cứu về bảo vệ danh tính số, nhận diện lừa đảo trực tuyến và trích dẫn nguồn học thuật chuẩn mực.",
      theme: "cream",
      tools: ["Infographic", "Fact-check", "Trích dẫn APA"],
      process:
        "Tổng hợp các tình huống thực tế sinh viên thường gặp, kiểm chứng nguồn tin và trình bày lại dưới dạng thẻ hướng dẫn ngắn gọn.",
      outcome:
        "Tạo bộ quy tắc 5 bước kiểm tra độ tin cậy thông tin dễ áp dụng trong học tập và nghiên cứu hằng ngày.",
      likes: 11,
      views: 27
    },
    {
      slug: "trinh-bay-du-lieu",
      index: "04",
      category: "Thiết kế & Web",
      year: "2026",
      title: "Trực quan hóa Dữ liệu Thói quen Số",
      summary:
        "Khảo sát nhỏ về thời gian sử dụng thiết bị số trong tuần của sinh viên và kể chuyện bằng biểu đồ trực quan.",
      theme: "slate",
      tools: ["Spreadsheet", "Biểu đồ SVG", "Kể chuyện dữ liệu"],
      process:
        "Thu thập dữ liệu ẩn danh trong lớp, làm sạch bảng tính và chọn dạng biểu đồ phù hợp để làm nổi bật khung giờ học tập hiệu quả nhất.",
      outcome:
        "Rèn kỹ năng đọc dữ liệu, trình bày ngắn gọn và rút ra đề xuất cân bằng thời gian màn hình cho sinh viên.",
      likes: 15,
      views: 36
    }
  ],
  guestbook: [
    {
      id: "gb-1",
      author: "Minh Anh",
      role: "Bạn cùng lớp · Khoa học quản lý",
      message: "Bố cục màu cam ấm nhìn trưởng thành và cuốn mắt thật sự, thích nhất phần thẻ 3D ở trang Giới thiệu!",
      createdAt: "2026-10-12"
    },
    {
      id: "gb-2",
      author: "Hoàng Nam",
      role: "Sinh viên Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội",
      message: "Quy trình 4 bước rất rõ chất sinh viên Khoa học quản lý, dễ đọc và gọn gàng trên điện thoại.",
      createdAt: "2026-10-18"
    }
  ]
};

export async function readDb() {
  for (const filePath of [TMP_FILE, DB_FILE]) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.projects) && Array.isArray(parsed.guestbook)) {
        return parsed;
      }
    } catch {
      // Thử nguồn tiếp theo nếu chưa tồn tại hoặc không đọc được
    }
  }
  await writeDb(INITIAL_DATA);
  return structuredClone(INITIAL_DATA);
}

export async function writeDb(data) {
  const payload = JSON.stringify(data, null, 2);
  try {
    await fs.mkdir(DB_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, payload, "utf8");
    return;
  } catch {
    // Trên Vercel serverless thư mục dự án chỉ đọc, fallback sang /tmp
  }
  try {
    await fs.writeFile(TMP_FILE, payload, "utf8");
  } catch {
    // Bỏ qua nếu môi trường không cho ghi đĩa
  }
}

export function slugifyVietnamese(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
