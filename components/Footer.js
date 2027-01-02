import TransitionLink from "./TransitionLink";
import MagneticLink from "./MagneticLink";
import RibbonMarquee from "./RibbonMarquee";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <RibbonMarquee />
      <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-identity">
          <p className="footer-name">
            <span className="footer-name-shadow footer-name-shadow-3" aria-hidden="true">Lưu Bích Hương</span>
            <span className="footer-name-shadow footer-name-shadow-2" aria-hidden="true">Lưu Bích Hương</span>
            <span className="footer-name-shadow footer-name-shadow-1" aria-hidden="true">Lưu Bích Hương</span>
            <span className="footer-name-main">Lưu Bích Hương</span>
          </p>
          <p className="footer-status mono">
            <span className="status-dot" aria-hidden="true" />
            <span>Khoa học quản lý · Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội</span>
          </p>
        </div>

        <nav className="footer-nav" aria-label="Liên kết cuối trang">
          <TransitionLink href="/">Trang chủ</TransitionLink>
          <TransitionLink href="/gioi-thieu/">Giới thiệu</TransitionLink>
          <TransitionLink href="/du-an/">Dự án</TransitionLink>
          <TransitionLink href="/tong-ket/">Tổng kết</TransitionLink>
        </nav>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        _lbhuong_ <span className="footer-script-sign">Bích Hương ✨</span>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy mono">
          © {year} Lưu Bích Hương · Portfolio Kỹ thuật số — Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo.
        </p>
        <MagneticLink className="back-to-top mono" href="#top">
          <span>Quay lại đầu trang ↑</span>
        </MagneticLink>
      </div>
    </footer>
    </>
  );
}
