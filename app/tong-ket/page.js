import { readDb } from "@/lib/portfolioDb";
import TiltCard from "@/components/TiltCard";
import GuestbookSection from "@/components/GuestbookSection";
import MagneticLink from "@/components/MagneticLink";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tổng kết"
};

const KEY_SKILLS = [
  {
    code: "Bài 1 · Mục 1.4",
    sticker: "🐱 Gọn gàng",
    title: "Tổ chức & chuẩn hóa dữ liệu số",
    detail:
      "Biết cách xây dựng cây thư mục khoa học, đặt tên tệp rõ ràng và làm chủ thao tác sao lưu, khôi phục dữ liệu an toàn trên máy tính."
  },
  {
    code: "Bài 2 · Mục 2.4",
    sticker: "🦉 Sáng suốt",
    title: "Tìm kiếm & thẩm định học thuật",
    detail:
      "Vận dụng từ khóa chuyên ngành và thang 5 tiêu chí độ tin cậy để chọn lọc tài liệu khoa học uy tín (OKRs/KPI) phục vụ ngành Khoa học quản lý."
  },
  {
    code: "Bài 3 · Mục 3.4",
    sticker: "🦊 Nhạy bén",
    title: "Kỹ năng viết Prompt bài bản",
    detail:
      "Hiểu rõ cách nâng cấp câu lệnh từ cơ bản đến nâng cao (vai trò, bối cảnh, đầu ra, kiểm chứng giáo trình) để AI hỗ trợ ôn tập chính xác."
  },
  {
    code: "Bài 4 · Mục 4.4",
    sticker: "🐰 Gắn kết",
    title: "Điều phối & hợp tác trực tuyến",
    detail:
      "Tổ chức làm việc nhóm 10 thành viên mạch lạc qua Zalo, Google Meet, Google Docs và Google Drive phân quyền rõ ràng."
  },
  {
    code: "Bài 5 · Mục 5.4",
    sticker: "🦋 Sáng tạo",
    title: "Sáng tạo nội dung số cùng AI",
    detail:
      "Phối hợp ChatGPT, DALL-E và Canva AI để hoàn thiện ấn phẩm Infographic trực quan, giữ vai trò chủ động định hướng của con người."
  },
  {
    code: "Bài 6 · Mục 6.4",
    sticker: "🐼 Liêm chính",
    title: "Liêm chính & đạo đức AI",
    detail:
      "Nắm vững Khung năng lực AI của USSH – VNU, biết cách trích dẫn minh bạch, bảo vệ quyền riêng tư và rèn tư duy phản biện độc lập."
  }
];

export default async function TongKetPage() {
  const db = await readDb();
  const totalProjects = db.projects.length;
  const totalViews = db.projects.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLikes = db.projects.reduce((sum, p) => sum + (p.likes || 0), 0);
  const totalMessages = db.guestbook.length;
  const maxViews = Math.max(1, ...db.projects.map((p) => p.views || 0));

  return (
    <>
      <section className="section page-start summary-hero-stage" aria-labelledby="summary-title">
        <div className="container">
          <div className="section-top-line summary-top-line">
            <div data-reveal="left" className="summary-title-wrap">
              <p className="section-tag mono">Tổng kết học phần VNU1001 · Lưu Bích Hương · SBD 75</p>
              <h1 className="section-heading" id="summary-title">
                Hành trình xây dựng Portfolio &amp; Dấu ấn học tập
              </h1>
              <div className="summary-cute-strip" aria-hidden="true">
                <span className="cute-badge cute-badge-pink">🐱 Meow Studio</span>
                <span className="cute-badge cute-badge-amber">✨ Blink Blink</span>
                <span className="cute-badge cute-badge-mint">🐰 6/6 Hoàn thành</span>
                <span className="cute-badge cute-badge-sky">🍓 SBD 75</span>
              </div>
            </div>
            <div data-reveal="right" className="summary-hero-right" style={{ "--reveal-delay": "100ms" }}>
              <span className="cute-float-doodle cute-doodle-1" aria-hidden="true">🐻</span>
              <span className="cute-float-doodle cute-doodle-2" aria-hidden="true">⭐</span>
              <MagneticLink className="btn-pill btn-pill-dark" href="/du-an/">
                <span>Xem lại 6 bài tập</span>
                <span className="pill-arrow pill-arrow-white" aria-hidden="true">↗</span>
              </MagneticLink>
            </div>
          </div>

          <div className="stats-4-grid">
            <TiltCard className="stat-tile stat-tile-light" reveal="left" revealDelay={0}>
              <span className="stat-big mono">{String(totalProjects).padStart(2, "0")}</span>
              <p className="stat-label">Bài tập &amp; Dự án đã đăng</p>
            </TiltCard>
            <TiltCard className="stat-tile stat-tile-dark" reveal="zoom" revealDelay={90}>
              <span className="stat-big mono">{totalViews}</span>
              <p className="stat-label">Tổng lượt xem chi tiết</p>
            </TiltCard>
            <TiltCard className="stat-tile stat-tile-orange" reveal="zoom" revealDelay={180}>
              <span className="stat-big mono">{totalLikes}</span>
              <p className="stat-label">Lượt thả tim ủng hộ</p>
            </TiltCard>
            <TiltCard className="stat-tile stat-tile-light" reveal="right" revealDelay={270}>
              <span className="stat-big mono">{String(totalMessages).padStart(2, "0")}</span>
              <p className="stat-label">Lời nhắn trong sổ lưu bút</p>
            </TiltCard>
          </div>

          <div className="analytics-bars-card" data-reveal="up" style={{ "--reveal-delay": "160ms" }}>
            <div className="analytics-bars-head">
              <div>
                <p className="section-tag mono">Thống kê tương tác thực tế · Dữ liệu động</p>
                <h2 className="analytics-bars-title">Mức độ quan tâm theo từng bài tập</h2>
              </div>
              <span className="pill-tag mono">{totalViews} lượt xem · {totalLikes} tim</span>
            </div>
            <div className="analytics-bars-list">
              {db.projects.map((p) => {
                const pct = Math.max(8, Math.round(((p.views || 0) / maxViews) * 100));
                return (
                  <div key={p.slug} className="analytics-bar-row">
                    <div className="analytics-bar-label">
                      <span className="mono analytics-bar-idx">Bài {p.index}</span>
                      <span className="analytics-bar-name">{p.title}</span>
                    </div>
                    <div className="analytics-bar-track" aria-hidden="true">
                      <div className="analytics-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mono analytics-bar-num">
                      {p.views || 0} xem · ♥ {p.likes || 0}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 1. Chia sẻ trải nghiệm và cảm nhận cá nhân */}
      <section className="section summary-reflection-section" aria-labelledby="reflection-heading">
        <div className="container">
          <div className="summary-essay-card" data-reveal="up">
            <span className="essay-corner-sticker essay-sticker-tl" aria-hidden="true">🐾 Nhật ký hành trình</span>
            <span className="essay-corner-sticker essay-sticker-tr" aria-hidden="true">🌸 USSH · 2026</span>
            <div className="summary-essay-head">
              <span className="pill-tag mono">01 · Trải nghiệm &amp; Cảm nhận cá nhân</span>
              <h2 className="summary-subhead" id="reflection-heading">
                Từ những bài tập rời rạc đến một ngôi nhà số mang dấu ấn riêng
              </h2>
            </div>
            <div className="summary-essay-body">
              <p>
                Khi bắt đầu học phần <strong>Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo</strong>, mình từng nghĩ việc làm Portfolio chỉ đơn thuần là gom các file bài tập lại vào một trang web cho đủ yêu cầu nộp bài. Thế nhưng, trong suốt quá trình tự tay hệ thống hóa từ <strong>Bài 1 đến Bài 6</strong>, lên bố cục bằng tư duy của sinh viên ngành <strong>Khoa học quản lý</strong>, rồi từng bước xây dựng giao diện web động bằng Next.js và xuất bản lên GitHub/Netlify, cảm nhận của mình đã thay đổi hoàn toàn.
              </p>
              <p>
                Dự án Portfolio này giúp mình nhìn lại trọn vẹn chặng đường rèn luyện của bản thân: từ những thao tác quản lý thư mục cơ bản nhất, cách đặt câu lệnh (Prompt) sao cho AI hiểu đúng trọng tâm môn học, cho đến khả năng phối hợp nhóm 10 người và ý thức giữ gìn liêm chính học thuật. Cảm giác tự mình hoàn thiện một website có thể mở xem mượt mà trên cả máy tính lẫn điện thoại, nơi thầy cô và bạn bè có thể đọc trực tiếp hoặc tải từng bản PDF nguyên bản xuống, thực sự mang lại rất nhiều hứng khởi và tự hào.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kiến thức và kỹ năng quan trọng nhất đã học được */}
      <section className="section summary-skills-section" aria-labelledby="skills-heading">
        <div className="container">
          <div className="section-top-line">
            <div data-reveal="left">
              <p className="section-tag mono">02 · Kiến thức &amp; Kỹ năng cốt lõi</p>
              <h2 className="section-heading" id="skills-heading">
                6 năng lực số quan trọng nhất rút ra từ môn học
              </h2>
            </div>
          </div>

          <div className="summary-skills-grid">
            {KEY_SKILLS.map((skill, idx) => (
              <TiltCard
                key={skill.code}
                className="summary-skill-card"
                reveal={idx % 2 === 0 ? "left" : "right"}
                revealDelay={(idx % 3) * 80}
              >
                <div className="summary-skill-top">
                  <span className="pill-tag mono">{skill.code}</span>
                  <span className="skill-animal-sticker mono">{skill.sticker}</span>
                </div>
                <h3 className="summary-skill-title">{skill.title}</h3>
                <p className="summary-skill-desc">{skill.detail}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Điểm tâm đắc nhất & Thách thức đã gặp phải */}
      <section className="section summary-highlights-section" aria-labelledby="highlights-heading">
        <div className="container">
          <div className="section-top-line">
            <div data-reveal="left">
              <p className="section-tag mono">03 · Nhìn lại quá trình xây dựng</p>
              <h2 className="section-heading" id="highlights-heading">
                Điều tâm đắc nhất &amp; Thách thức đã vượt qua
              </h2>
            </div>
          </div>

          <div className="goals-grid project-detail-cards">
            <TiltCard className="goal-card goal-card-light summary-highlight-card" reveal="left" revealDelay={80}>
              <div className="card-top">
                <span className="pill-tag mono">Điểm tâm đắc nhất</span>
                <span className="cute-badge cute-badge-amber" aria-hidden="true">🐶 Tự hào xỉu</span>
              </div>
              <h3 className="goal-title">Trải nghiệm trực quan, rõ ràng và mang đậm dấu ấn cá nhân</h3>
              <ul className="summary-bullet-list">
                <li>
                  <strong>Cấu trúc mạch lạc, dễ chấm bài:</strong> Toàn bộ 6 bài tập đều bám sát mục 1.4 – 6.4, có ảnh minh họa riêng, tóm tắt từ khóa nổi bật và nút tải PDF đồng bộ tên tiếng Việt chuẩn chỉnh.
                </li>
                <li>
                  <strong>Xem PDF mượt trên mọi thiết bị:</strong> Tích hợp trình đọc PDF trực tiếp bằng PDF.js giúp xem rõ từng trang ngay trên màn hình điện thoại mà không bị lỗi trắng trang như thẻ iframe thông thường.
                </li>
                <li>
                  <strong>Thẩm mỹ &amp; tương tác có chiều sâu:</strong> Phối màu kem ấm – cam đặc trưng, hỗ trợ chuyển đổi 3 chế độ Sáng / Hồng Đào Pastel / Tối bền vững, mạng lưới 1.600 nơ-ron (hoặc 2.500 hoa rơi) ở trang chủ và thẻ xếp tầng hiện đại.
                </li>
              </ul>
            </TiltCard>

            <TiltCard className="goal-card goal-card-dark summary-highlight-card" reveal="right" revealDelay={180}>
              <div className="card-top">
                <span className="pill-tag pill-tag-dark mono">Thách thức &amp; Cách khắc phục</span>
                <span className="cute-badge cute-badge-pink" aria-hidden="true">🦊 Vượt ải thành công</span>
              </div>
              <h3 className="goal-title">Những khó khăn thực tế khi đưa Portfolio lên web</h3>
              <ul className="summary-bullet-list summary-bullet-list-dark">
                <li>
                  <strong>Lần đầu làm quen quy trình GitHub &amp; Deploy:</strong> Việc kết nối mã nguồn, xử lý lỗi build trên Netlify và đồng bộ dữ liệu động ban đầu khá bỡ ngỡ, nhưng nhờ kiểm tra từng bước với quy trình build chuẩn hóa mọi thứ đã vận hành ổn định.
                </li>
                <li>
                  <strong>Tối ưu đa thiết bị &amp; trình duyệt:</strong> Gặp tình huống trang bị giật trên Chrome, tràn chữ trên điện thoại hay nhảy vị trí cuộn khi chuyển trang; mình đã tinh chỉnh CSS responsive, tách hiệu ứng nhẹ cho mobile và sửa lại luồng điều hướng.
                </li>
                <li>
                  <strong>Đồng bộ tên tệp &amp; hiển thị giao diện tối:</strong> Phải rà soát kỹ từng nhãn chữ trong Dark Mode cũng như chuẩn hóa cả tên tệp trên máy chủ lẫn thẻ tiêu đề bên trong PDF để khi mở tab mới hay tải về đều thống nhất hoàn toàn.
                </li>
              </ul>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 4. Định hướng áp dụng kỹ năng trong tương lai */}
      <section className="section summary-reflection-section" aria-labelledby="future-heading">
        <div className="container">
          <div className="summary-essay-card" data-reveal="up">
            <span className="essay-corner-sticker essay-sticker-tl" aria-hidden="true">🚀 Tầm nhìn 2026+</span>
            <span className="essay-corner-sticker essay-sticker-tr" aria-hidden="true">🎓 Khoa học quản lý</span>
            <div className="summary-essay-head">
              <span className="pill-tag mono">04 · Định hướng áp dụng trong tương lai</span>
              <h2 className="summary-subhead" id="future-heading">
                Ứng dụng năng lực số vào học tập, nghiên cứu &amp; quản trị hiện đại
              </h2>
            </div>
            <div className="summary-essay-body">
              <p>
                Sau học phần này, mình sẽ tiếp tục áp dụng thói quen <strong>tổ chức dữ liệu khoa học</strong> và <strong>tìm kiếm nâng cao</strong> (toán tử học thuật, thẩm định độ tin cậy nguồn tin) vào các môn chuyên ngành, tiểu luận, nghiên cứu khoa học sinh viên và khóa luận tốt nghiệp ngành Khoa học quản lý.
              </p>
              <p>
                Song song đó, kỹ năng <strong>viết Prompt có cấu trúc</strong>, <strong>điều phối dự án nhóm trực tuyến</strong> và bộ <strong>7 nguyên tắc sử dụng AI có trách nhiệm</strong> sẽ là hành trang giúp mình làm việc hiệu quả hơn trong môi trường công sở số, luôn giữ vững tư duy phản biện, tính minh bạch và bản sắc cá nhân.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GuestbookSection />
    </>
  );
}
