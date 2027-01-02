import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "portfolio-db.json");
const TMP_FILE = path.join(os.tmpdir(), "bich-huong-portfolio-db-v10.json");

const INITIAL_DATA = {
  projects: [
    {
      slug: "bai-1-thao-tac-tep-tin-thu-muc",
      index: "01",
      moduleCode: "Bài 1 - Bài tập 1 của mục 1.4 · Máy tính & Thiết bị ngoại vi",
      category: "Kỹ năng & Dữ liệu số",
      year: "2026",
      title: "Thao tác cơ bản với tệp tin và thư mục",
      summary:
        "Thực hành tổ chức cây thư mục khoa học trên **Windows File Explorer** (**ThucHanh_LuuBichHuong**, **TaiLieu**), **đặt tên tệp chuẩn hóa** và làm chủ các thao tác **sao chép, di chuyển, xóa và khôi phục dữ liệu**.",
      theme: "vermilion",
      tools: ["Windows 11", "File Explorer", "Quản lý tệp"],
      process:
        "Khởi tạo thư mục **ThucHanh_LuuBichHuong** và thư mục con **TaiLieu**; tạo mới, đổi tên tệp **GhiChu.txt** thành **GhiChuQuanTrong.txt**; thực hành **Copy & Paste (Ctrl+C/Ctrl+V)**, **Cut & Paste (Ctrl+X/Ctrl+V)**, xóa tạm vào **Recycle Bin**, xóa vĩnh viễn (**Shift+Delete**) và khôi phục (**Restore**) kèm ảnh chụp minh chứng từng bước.",
      outcome:
        "Hình thành thói quen **sắp xếp tài liệu học tập gọn gàng**, **đặt tên tệp rõ ràng** và **hạn chế thất lạc dữ liệu** khi làm việc trên máy tính.",
      pdfUrl: "/pdfs/B%C3%A0i%201%20-%20B%C3%A0i%20t%E1%BA%ADp%201%20c%E1%BB%A7a%20m%E1%BB%A5c%201.4%20Thao%20t%C3%A1c%20c%C6%A1%20b%E1%BA%A3n%20v%E1%BB%9Bi%20t%E1%BB%87p%20tin%20v%C3%A0%20th%C6%B0%20m%E1%BB%A5c.pdf",
      pdfFileName: "Bài 1 - Bài tập 1 của mục 1.4 Thao tác cơ bản với tệp tin và thư mục.pdf",
      coverImage: "/images/projects/bai-1-cover.jpg",
      pageCount: 6,
      likes: 24,
      views: 68
    },
    {
      slug: "bai-2-tim-kiem-danh-gia-thong-tin-hoc-thuat",
      index: "02",
      moduleCode: "Bài 2 - Bài tập 2 của mục 2.4 · Khai thác dữ liệu & Thông tin",
      category: "Kỹ năng & Dữ liệu số",
      year: "2026",
      title: "Tìm kiếm và đánh giá nguồn thông tin học thuật (Mô hình OKRs)",
      summary:
        "Vận dụng **toán tử tìm kiếm nâng cao** (**\"OKRs\"**, **site:**, **filetype:pdf**, **AND/OR**) để thu thập và thẩm định **12 nguồn tài liệu khoa học** theo **5 tiêu chí độ tin cậy** **thang điểm 10**.",
      theme: "obsidian",
      tools: ["Google Scholar", "ScienceDirect", "Toán tử site:/filetype:", "Thang đánh giá 10đ"],
      process:
        "Xác định từ khóa chuyên ngành kết hợp **toán tử tìm kiếm nâng cao** (**\"OKRs\"**, **site:sciencedirect.com**, **filetype:pdf**, **AND/OR**); thu thập **12 tài liệu** trong và ngoài nước; phân thành **3 nhóm nội dung**; chấm điểm từng nguồn dựa trên **tác giả, nhà xuất bản, phương pháp nghiên cứu, trích dẫn/DOI và tính cập nhật**; lập **bảng tổng hợp xếp hạng** kèm danh mục tham khảo.",
      outcome:
        "Sàng lọc được các **nghiên cứu nền tảng uy tín (10/10, 9/10)** và nhận diện các **nguồn chưa đủ kiểm chứng**, phục vụ trực tiếp cho nghiên cứu **ngành Khoa học quản lý**.",
      pdfUrl: "/pdfs/B%C3%A0i%202%20-%20B%C3%A0i%20t%E1%BA%ADp%202%20c%E1%BB%A7a%20m%E1%BB%A5c%202.4%20T%C3%ACm%20ki%E1%BA%BFm%20v%C3%A0%20%C4%91%C3%A1nh%20gi%C3%A1%20th%C3%B4ng%20tin%20h%E1%BB%8Dc%20thu%E1%BA%ADt.pdf",
      pdfFileName: "Bài 2 - Bài tập 2 của mục 2.4 Tìm kiếm và đánh giá thông tin học thuật.pdf",
      coverImage: "/images/projects/bai-2-cover.jpg",
      pageCount: 10,
      likes: 21,
      views: 54
    },
    {
      slug: "bai-3-thiet-ke-thu-nghiem-prompt-ai",
      index: "03",
      moduleCode: "Bài 3 - Bài tập 2 của mục 3.4 · Tổng quan về Trí tuệ nhân tạo",
      category: "Trí tuệ nhân tạo (AI)",
      year: "2026",
      title: "Thiết kế và thử nghiệm Prompt trong học tập với AI",
      summary:
        "Xây dựng và so sánh hiệu quả **9 phiên bản prompt (Cơ bản → Cải tiến → Nâng cao)** cho **3 tác vụ học tập** môn **Triết học Mác – Lênin**, từ đó rút ra **8 nguyên tắc viết prompt hiệu quả**.",
      theme: "cream",
      tools: ["Prompt Engineering", "ChatGPT", "So sánh & Đánh giá"],
      process:
        "Chọn 3 tác vụ (tóm tắt **định nghĩa vật chất của V.I. Lênin**, giải thích **mối quan hệ vật chất – ý thức**, tạo bộ câu hỏi ôn tập **nguyên lý mối liên hệ phổ biến**); thiết kế **3 cấp độ prompt** cho mỗi tác vụ; đối chiếu đầu ra thực tế kèm phụ lục ảnh chụp minh chứng (**Hình A1–C3**) và phân tích nguyên nhân **nâng cao chất lượng câu lệnh**.",
      outcome:
        "Hệ thống hóa **8 nguyên tắc viết prompt chuẩn xác** (**vai trò, bối cảnh, nhiệm vụ, cấu trúc đầu ra, kiểm chứng giáo trình**) giúp **khai thác AI an toàn** trong ôn tập đại học.",
      pdfUrl: "/pdfs/B%C3%A0i%203%20-%20B%C3%A0i%20t%E1%BA%ADp%202%20c%E1%BB%A7a%20m%E1%BB%A5c%203.4%20Vi%E1%BA%BFt%20Prompt%20hi%E1%BB%87u%20qu%E1%BA%A3%20cho%20c%C3%A1c%20t%C3%A1c%20v%E1%BB%A5%20h%E1%BB%8Dc%20t%E1%BA%ADp.pdf",
      pdfFileName: "Bài 3 - Bài tập 2 của mục 3.4 Viết Prompt hiệu quả cho các tác vụ học tập.pdf",
      coverImage: "/images/projects/bai-3-cover.jpg",
      pageCount: 17,
      likes: 29,
      views: 79
    },
    {
      slug: "bai-4-cong-cu-hop-tac-truc-tuyen",
      index: "04",
      moduleCode: "Bài 4 - Bài tập 3 của mục 4.4 · Giao tiếp & Hợp tác môi trường số",
      category: "Hợp tác & Đạo đức số",
      year: "2026",
      title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
      summary:
        "Báo cáo trải nghiệm cá nhân thiết lập và vận hành **Zalo, Google Meet, Google Docs và Google Drive** trong dự án nhóm **10 thành viên** (**Fieldtrip: Customs and Traditions in Hanoi**).",
      theme: "slate",
      tools: ["Zalo", "Google Meet", "Google Docs", "Google Drive"],
      process:
        "Thiết lập nhóm chat **Zalo** điều phối và họp trực tuyến **Google Meet**; tổ chức cây thư mục 2 cấp trên **Google Drive** (**Nhóm Phở, Nhóm Văn Miếu – Quốc Tử Giám**) phân quyền rõ ràng; soạn thảo kịch bản cộng tác trên **Google Docs**; theo dõi nhật ký **5 nhiệm vụ cá nhân** và phân tích sâu **3 thách thức – 3 giải pháp nhóm**.",
      outcome:
        "Hoàn thành **100% 5 đầu việc đúng tiến độ** với hơn **10 lượt tương tác góp ý tích cực**, rút ra bài học **quản trị tiến độ và phân công minh bạch** trong nhóm số.",
      pdfUrl: "/pdfs/B%C3%A0i%204%20-%20B%C3%A0i%20t%E1%BA%ADp%203%20c%E1%BB%A7a%20m%E1%BB%A5c%204.4%20S%E1%BB%AD%20d%E1%BB%A5ng%20c%C3%B4ng%20c%E1%BB%A5%20h%E1%BB%A3p%20t%C3%A1c%20tr%E1%BB%B1c%20tuy%E1%BA%BFn%20cho%20d%E1%BB%B1%20%C3%A1n%20nh%C3%B3m.pdf",
      pdfFileName: "Bài 4 - Bài tập 3 của mục 4.4 Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm.pdf",
      coverImage: "/images/projects/bai-4-cover.jpg",
      pageCount: 8,
      likes: 26,
      views: 63
    },
    {
      slug: "bai-5-ung-dung-ai-sang-tao-noi-dung-so",
      index: "05",
      moduleCode: "Bài 5 - Bài tập 2 của mục 5.4 · Sáng tạo nội dung số",
      category: "Trí tuệ nhân tạo (AI)",
      year: "2026",
      title: "Ứng dụng công cụ AI tạo sinh trong sáng tạo nội dung số",
      summary:
        "Phối hợp **ChatGPT, DALL-E và Canva AI** để lên ý tưởng, tạo minh họa và hoàn thiện sản phẩm **Infographic** **\"5 nguyên tắc sử dụng AI có trách nhiệm trong học tập và sáng tạo nội dung số\"**.",
      theme: "vermilion",
      tools: ["ChatGPT", "DALL-E 3", "Canva AI", "Infographic"],
      process:
        "Xác định thông điệp chính; dùng **ChatGPT** phát triển nội dung **5 nguyên tắc** rồi biên tập súc tích; viết prompt **DALL-E** tạo hình minh họa phong cách học đường hiện đại; đưa vào **Canva AI** **dàn bố cục dọc**, tinh chỉnh màu sắc, phông chữ, **so sánh ưu/nhược điểm từng công cụ** và hoàn thiện sản phẩm cuối.",
      outcome:
        "Tạo ra **ấn phẩm Infographic trực quan, cân đối** và khẳng định **vai trò chủ động của con người** trong việc **định hướng, kiểm chứng và tạo dấu ấn sáng tạo riêng**.",
      pdfUrl: "/pdfs/B%C3%A0i%205%20-%20B%C3%A0i%20t%E1%BA%ADp%202%20c%E1%BB%A7a%20m%E1%BB%A5c%205.4%20S%E1%BB%AD%20d%E1%BB%A5ng%20AI%20t%E1%BA%A1o%20sinh%20%C4%91%E1%BB%83%20h%E1%BB%97%20tr%E1%BB%A3%20s%C3%A1ng%20t%E1%BA%A1o%20n%E1%BB%99i%20dung.pdf",
      pdfFileName: "Bài 5 - Bài tập 2 của mục 5.4 Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung.pdf",
      coverImage: "/images/projects/bai-5-cover.avif",
      pageCount: 10,
      likes: 31,
      views: 84
    },
    {
      slug: "bai-6-su-dung-ai-co-trach-nhiem-dao-duc",
      index: "06",
      moduleCode: "Bài 6 - Bài tập 4 của mục 6.4 · An toàn & Liêm chính học thuật",
      category: "Hợp tác & Đạo đức số",
      year: "2026",
      title: "Sử dụng AI có trách nhiệm và đạo đức trong học tập & nghiên cứu",
      summary:
        "Nghiên cứu **Khung năng lực AI** của **Trường ĐH KHXH&NV – ĐHQGHN (11/2025)**, thực hành **trích dẫn minh bạch AI** và xây dựng bộ **7 nguyên tắc cá nhân** kèm **Infographic minh họa**.",
      theme: "obsidian",
      tools: ["Khung năng lực AI USSH", "Liêm chính học thuật", "Infographic"],
      process:
        "Phân tích **chính sách AI của nhà trường**; thực nghiệm dùng **ChatGPT** lập dàn ý bài thuyết trình **\"Ứng dụng AI trong quản lý nhân sự\"** kèm **kiểm chứng và khai báo minh bạch**; phân tích ranh giới giữa hỗ trợ hợp lý và **gian lận học thuật, bản quyền và quyền riêng tư**; đúc kết bộ **7 nguyên tắc cá nhân**.",
      outcome:
        "Hoàn thiện **bộ 7 nguyên tắc thực hành AI có trách nhiệm** và sản phẩm Infographic trực quan, giúp sinh viên giữ vững **tư duy độc lập** và tính **liêm chính học thuật**.",
      pdfUrl: "/pdfs/B%C3%A0i%206%20-%20B%C3%A0i%20t%E1%BA%ADp%204%20c%E1%BB%A7a%20m%E1%BB%A5c%206.4%20S%E1%BB%AD%20d%E1%BB%A5ng%20AI%20c%C3%B3%20tr%C3%A1ch%20nhi%E1%BB%87m%20trong%20h%E1%BB%8Dc%20t%E1%BA%ADp%20v%C3%A0%20nghi%C3%AAn%20c%E1%BB%A9u.pdf",
      pdfFileName: "Bài 6 - Bài tập 4 của mục 6.4 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu.pdf",
      coverImage: "/images/projects/bai-6-cover.jpg",
      pageCount: 8,
      likes: 27,
      views: 72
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
    // Trên Vercel/Netlify serverless thư mục dự án chỉ đọc, fallback sang /tmp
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
