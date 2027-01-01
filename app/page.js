import Hero from "@/components/Hero";
import WorksShowcase from "@/components/WorksShowcase";
import GuestbookSection from "@/components/GuestbookSection";
import TiltCard from "@/components/TiltCard";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticLink from "@/components/MagneticLink";
import TransitionLink from "@/components/TransitionLink";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Hero />

      {/* Section Giới thiệu: Statement 2 tông màu + khối hình học xoay + 3 cột kẻ mảnh */}
      <section className="section about-section" id="gioi-thieu" aria-labelledby="intro-heading">
        <div className="container">
          <div className="section-meta-row">
            <div className="meta-left" data-reveal="left">
              <p className="section-tag mono">Giới thiệu</p>
              <span className="pill-tag mono">Portfolio Kỹ thuật số</span>
            </div>

            <div className="about-ornament" id="about-ornament" aria-hidden="true" data-reveal="zoom" style={{ "--reveal-delay": "100ms" }}>
              <svg viewBox="0 0 88 88" width="72" height="72" fill="none">
                <circle cx="44" cy="44" r="39" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="4 4" />
                <polygon points="44,10 74,27 74,61 44,78 14,61 14,27" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.25" />
                <polygon points="44,18 67,57 21,57" stroke="#ff4d1f" strokeWidth="1.45" />
                <circle cx="44" cy="44" r="4" fill="#ff4d1f" />
              </svg>
            </div>
          </div>

          <div className="about-statement-grid">
            <div className="statement-box" data-reveal="blur" style={{ "--reveal-delay": "120ms" }}>
              {/* Các sticker & hình dán đáng yêu bao quanh khung chữ */}
              <span className="intro-sticker intro-sticker-tl" aria-hidden="true">🌷 Chào cậu!</span>
              <span className="intro-sticker intro-sticker-tr" aria-hidden="true">✨ SBD 75</span>
              <span className="intro-sticker intro-sticker-bl" aria-hidden="true">🎀 _lbhuong_</span>
              <span className="intro-sticker intro-sticker-br" aria-hidden="true">☁️ Nhân văn</span>

              <h2 className="statement-heading" id="intro-heading">
                Mình là{" "}
                <span className="intro-highlight intro-hl-orange">Lưu Bích Hương</span>, sinh viên ngành{" "}
                <span className="intro-highlight intro-hl-pink">Khoa học quản lý</span> tại{" "}
                <span className="intro-highlight intro-hl-gold">
                  Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội
                </span>
                .{" "}
                <span className="tone-muted">
                  Yêu thích tư duy tổ chức mạch lạc, sáng tạo nội dung số và cách công nghệ nâng tầm hiệu quả quản trị mỗi ngày.
                </span>
              </h2>
            </div>

            <TiltCard className="about-sparkle-stage" reveal="zoom" revealDelay={160}>
              <div className="sparkle-stage-inner">
                <span className="sparkle-blob sparkle-blob-pink" aria-hidden="true" />
                <span className="sparkle-blob sparkle-blob-gold" aria-hidden="true" />
                <span className="sparkle-blob sparkle-blob-mint" aria-hidden="true" />

                {/* Các ngôi sao blink blink nhiều màu sắc */}
                <span className="cute-star cute-star-1" aria-hidden="true">✦</span>
                <span className="cute-star cute-star-2" aria-hidden="true">✦</span>
                <span className="cute-star cute-star-3" aria-hidden="true">✦</span>
                <span className="cute-star cute-star-4" aria-hidden="true">✦</span>
                <span className="cute-star cute-star-5" aria-hidden="true">★</span>

                {/* Biểu tượng ngôi sao đáng yêu trung tâm */}
                <div className="sparkle-mascot" aria-hidden="true">
                  <svg viewBox="0 0 120 120" width="94" height="94" fill="none">
                    <circle cx="60" cy="60" r="52" fill="#fffaf5" fillOpacity="0.88" stroke="#f4730f" strokeWidth="2.5" strokeDasharray="6 5" />
                    <path
                      d="M60 16L70.5 43.2L99 45.6L77.2 64.2L83.8 92L60 77.2L36.2 92L42.8 64.2L21 45.6L49.5 43.2L60 16Z"
                      fill="#fbbf24"
                      stroke="#f4730f"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <circle cx="51" cy="57" r="3.2" fill="#1e1917" />
                    <circle cx="69" cy="57" r="3.2" fill="#1e1917" />
                    <circle cx="46.5" cy="62.5" r="3.5" fill="#fb7185" fillOpacity="0.65" />
                    <circle cx="73.5" cy="62.5" r="3.5" fill="#fb7185" fillOpacity="0.65" />
                    <path d="M54.5 64C57.2 67.2 62.8 67.2 65.5 64" stroke="#1e1917" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="sparkle-chips">
                  <span className="sparkle-chip chip-pink">💖 _lbhuong_ · SBD 75</span>
                  <span className="sparkle-chip chip-orange">✨ Khoa học quản lý</span>
                  <span className="sparkle-chip chip-mint">🌸 Sáng tạo số 2026</span>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="editorial-columns">
            <div className="editorial-col" data-reveal="left" style={{ "--reveal-delay": "60ms" }}>
              <h3 className="col-title">Tư duy Quản trị &amp; Hệ thống</h3>
              <p className="col-text">
                Kết hợp nền tảng Khoa học quản lý với phương pháp ghi chép, lập kế hoạch và tổ chức bài tập khoa học.
              </p>
            </div>
            <div className="editorial-col" data-reveal="up" style={{ "--reveal-delay": "160ms" }}>
              <h3 className="col-title">Nhạy bén Công nghệ số</h3>
              <p className="col-text">
                Chủ động tìm hiểu công cụ số hiện đại để trình bày báo cáo, quản lý dự án nhóm và xây dựng sản phẩm thẩm mỹ.
              </p>
            </div>
            <div className="editorial-col" data-reveal="right" style={{ "--reveal-delay": "260ms" }}>
              <h3 className="col-title">Chia sẻ &amp; Kết nối</h3>
              <p className="col-text">
                Toàn bộ website động triển khai gọn nhẹ trên Netlify (netlify.app), giúp giảng viên và bạn bè theo dõi tiến trình học tập dễ dàng.
              </p>
            </div>
          </div>

          <div className="about-cta-inline" data-reveal="up" style={{ "--reveal-delay": "140ms" }}>
            <MagneticLink className="btn-pill btn-pill-dark" href="/gioi-thieu/">
              <span>Khám phá câu chuyện &amp; hồ sơ chi tiết</span>
              <span className="pill-arrow pill-arrow-white" aria-hidden="true">↗</span>
            </MagneticLink>
          </div>
        </div>
      </section>

      {/* Khu vực Works tương tác — lấy cảm hứng từ ashishtewari.in/#works */}
      <WorksShowcase />

      {/* Section Mục tiêu học tập: 2 thẻ tương phản Sáng / Đen lật trục X lệch nhau 0.12s */}
      <section className="section goals-section" id="muc-tieu" aria-labelledby="goals-heading">
        <div className="container">
          <div className="section-top-line">
            <p className="section-tag mono" data-reveal="down">Lộ trình phát triển</p>
            <h2 className="section-heading" id="goals-heading" data-reveal="right" style={{ "--reveal-delay": "90ms" }}>
              Mục tiêu học tập &amp; định hướng
            </h2>
          </div>

          <div className="goals-grid">
            <div className="goal-flip-item" data-reveal="left" style={{ "--reveal-delay": "80ms" }}>
              <TiltCard className="goal-card goal-card-light">
                <div className="card-top">
                  <span className="pill-tag mono">Mục tiêu học tập</span>
                </div>
                <h3 className="goal-title">Xây nền tảng vững chắc</h3>
                <p className="goal-copy">
                  Nắm chắc nền tảng Khoa học quản lý kết hợp tư duy công nghệ số, biến mỗi bài tập môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo thành một sản phẩm chỉn chu, có chiều sâu.
                </p>
              </TiltCard>
            </div>

            <div className="goal-flip-item" data-reveal="right" style={{ "--reveal-delay": "200ms" }}>
              <TiltCard className="goal-card goal-card-dark">
                <div className="card-top">
                  <span className="pill-tag pill-tag-dark mono">Định hướng phát triển</span>
                </div>
                <h3 className="goal-title">Tạo ra sản phẩm có ích</h3>
                <p className="goal-copy">
                  Phát triển theo hướng quản lý dự án &amp; truyền thông số năng động, biết phối hợp con người, dữ liệu và công cụ để tạo giá trị bền vững.
                </p>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* Sổ lưu bút tương tác lưu thật trên server */}
      <GuestbookSection />

      {/* Section Mục tiêu Portfolio: Dải cam vermilion bo góc + ảnh tách nền góc phải */}
      <section className="band-section" id="muc-tieu-portfolio" aria-labelledby="portfolio-heading">
        <div className="band-card band-card-with-portrait" data-reveal="zoom">
          <div className="band-inner">
            <p className="band-tag mono" data-reveal="down" style={{ "--reveal-delay": "80ms" }}>Mục tiêu Portfolio</p>
            <h2 className="band-statement" id="portfolio-heading" data-reveal="blur" style={{ "--reveal-delay": "160ms" }}>
              Lưu trữ các bài tập môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo, giúp truy cập và chia sẻ dễ dàng.
            </h2>
            <div className="band-actions" id="closing-actions" data-reveal="up" style={{ "--reveal-delay": "240ms" }}>
              <MagneticLink className="btn-pill btn-pill-dark" href="/tong-ket/">
                <span>Xem tổng kết</span>
                <span className="pill-arrow pill-arrow-white" aria-hidden="true">↗</span>
              </MagneticLink>
              <TransitionLink className="band-link" href="/gioi-thieu/">
                Đọc trang giới thiệu
              </TransitionLink>
            </div>
          </div>

          <div className="band-portrait-right" data-reveal="right" style={{ "--reveal-delay": "180ms" }}>
            <img
              src="/images/huong-point-cutout.png"
              alt="Lưu Bích Hương"
              className="band-portrait-img"
            />
          </div>
        </div>
      </section>
    </>
  );
}
