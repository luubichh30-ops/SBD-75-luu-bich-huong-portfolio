import { readDb } from "@/lib/portfolioDb";
import TiltCard from "@/components/TiltCard";
import GuestbookSection from "@/components/GuestbookSection";
import MagneticLink from "@/components/MagneticLink";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tổng kết"
};

export default async function TongKetPage() {
  const db = await readDb();
  const totalProjects = db.projects.length;
  const totalViews = db.projects.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLikes = db.projects.reduce((sum, p) => sum + (p.likes || 0), 0);
  const totalMessages = db.guestbook.length;

  return (
    <>
      <section className="section page-start" aria-labelledby="summary-title">
        <div className="container">
          <div className="section-top-line">
            <div data-reveal="left">
              <p className="section-tag mono">Thống kê trực tiếp từ Server · 2026</p>
              <h1 className="section-heading" id="summary-title">
                Tổng kết học phần &amp; Tương tác thực tế
              </h1>
            </div>
            <div data-reveal="right" style={{ "--reveal-delay": "100ms" }}>
              <MagneticLink className="btn-pill btn-pill-dark" href="/du-an/">
                <span>Quản lý bài tập</span>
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
        </div>
      </section>

      <GuestbookSection />
    </>
  );
}
