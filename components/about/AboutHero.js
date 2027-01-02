"use client";

import TiltCard from "@/components/TiltCard";
import MagneticLink from "@/components/MagneticLink";
import TransitionLink from "@/components/TransitionLink";

export default function AboutHero() {
  return (
    <section className="about-hero-section" aria-labelledby="about-page-title">
      <div className="container">
        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <div className="about-kicker-row" data-reveal="down">
              <span className="pill-tag mono">Hồ sơ cá nhân · 2026</span>
              <span className="about-school-chip mono">USSH · VNU Hà Nội</span>
            </div>

            <h1 className="about-display" id="about-page-title" data-reveal="left" style={{ "--reveal-delay": "80ms" }}>
              Xin chào, mình là
              <br />
              <span className="about-name-accent">Lưu Bích Hương.</span>
            </h1>

            <p className="about-lead" data-reveal="blur" style={{ "--reveal-delay": "160ms" }}>
              Mình là sinh viên ngành <strong>Khoa học quản lý</strong> tại{" "}
              <strong>Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội</strong>.
              Mình tin rằng quản trị hiện đại không chỉ là con số hay quy trình khô khan, mà là nghệ
              thuật kết nối con người, sắp xếp ý tưởng mạch lạc và ứng dụng công nghệ số để tạo ra
              những giá trị thật sự gần gũi.
            </p>

            <p className="about-sublead" data-reveal="blur" style={{ "--reveal-delay": "230ms" }}>
              Trang giới thiệu này là nơi mình chia sẻ cách mình học tập, những giá trị cốt lõi định
              hình tư duy của bản thân, lộ trình trưởng thành tại giảng đường Nhân văn và những
              nguồn cảm hứng nuôi dưỡng sự năng động mỗi ngày.
            </p>

            <div className="hero-actions" data-reveal="up" style={{ "--reveal-delay": "300ms" }}>
              <MagneticLink className="btn-pill btn-pill-dark" href="#luan-diem">
                <span>Khám phá giá trị cốt lõi</span>
                <span className="pill-arrow pill-arrow-white" aria-hidden="true">↓</span>
              </MagneticLink>
              <TransitionLink className="about-inline-link" href="/du-an/">
                Xem các bài tập đã làm ↗
              </TransitionLink>
            </div>
          </div>

          {/* Khung chân dung & hình dán 3D nổi khối — di chuột để thấy các lớp tách chiều sâu */}
          <div className="about-portrait-stage" data-reveal="zoom" style={{ "--reveal-delay": "140ms" }}>
            <TiltCard className="about-portrait-card" maxDeg={18} draggable3D>
              <div className="portrait-canvas">
                <img
                  src="/images/huong-about-card.jpg"
                  alt="Chân dung Lưu Bích Hương"
                  className="portrait-photo-full"
                />

                {/* Hình dán 3D nổi ở các tầng translateZ khác nhau */}
                <span className="sticker-3d sticker-top-left mono" aria-hidden="true">
                  ✦ USSH · VNU
                </span>
                <span className="sticker-3d sticker-bottom-left" aria-hidden="true">
                  <span className="status-dot" />
                  <span className="mono">Hà Nội · 2026</span>
                </span>
              </div>

              <div className="portrait-foot">
                <div>
                  <p className="portrait-name">Lưu Bích Hương</p>
                  <p className="portrait-meta mono">Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội</p>
                </div>
                <span className="portrait-badge mono">Di chuột / kéo để xoay 3D</span>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Dải 4 thông tin tóm tắt kẻ mảnh */}
        <dl className="profile-strip">
          <div className="profile-strip-item" data-reveal="left">
            <dt className="mono">Họ và tên</dt>
            <dd>Lưu Bích Hương</dd>
          </div>
          <div className="profile-strip-item" data-reveal="up" style={{ "--reveal-delay": "80ms" }}>
            <dt className="mono">Chuyên ngành</dt>
            <dd>Khoa học quản lý</dd>
          </div>
          <div className="profile-strip-item" data-reveal="up" style={{ "--reveal-delay": "160ms" }}>
            <dt className="mono">Trường đại học</dt>
            <dd>Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội</dd>
          </div>
          <div className="profile-strip-item" data-reveal="right" style={{ "--reveal-delay": "240ms" }}>
            <dt className="mono">Học phần trọng tâm</dt>
            <dd>Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
