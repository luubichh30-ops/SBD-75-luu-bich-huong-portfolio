"use client";

import TiltCard from "@/components/TiltCard";
import TransitionLink from "@/components/TransitionLink";

const MILESTONES = [
  {
    period: "Khởi đầu đại học",
    badge: "Giảng đường Nhân văn",
    title: "Trở thành sinh viên Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội",
    org: "Khoa Khoa học Quản lý · USSH – VNU",
    desc: "Làm quen với môi trường đại học năng động, tiếp cận phương pháp nghiên cứu xã hội, tư duy phản biện và các hoạt động ngoại khóa gắn kết sinh viên."
  },
  {
    period: "Nền tảng chuyên ngành",
    badge: "Khoa học quản lý",
    title: "Xây dựng tư duy hoạch định, tổ chức và điều phối nguồn lực",
    org: "Các học phần đại cương & cơ sở ngành",
    desc: "Tìm hiểu bản chất của quản trị tổ chức, phân tích chính sách, quản lý con người và thực hành làm việc nhóm qua nhiều bài thảo luận tình huống."
  },
  {
    period: "Học kỳ 2026",
    badge: "Công nghệ số",
    title: "Chinh phục học phần Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo & xây dựng Portfolio",
    org: "Ứng dụng công cụ số vào học tập",
    desc: "Thực hành tổ chức thông tin số, an toàn trực tuyến, trực quan hóa dữ liệu và triển khai website động trên Netlify (netlify.app) để lưu trữ toàn bộ hành trình học tập."
  },
  {
    period: "Định hướng tiếp theo",
    badge: "Phát triển bản thân",
    title: "Kết nối kiến thức quản lý với dự án thực tế & truyền thông số",
    org: "Mục tiêu dài hạn",
    desc: "Tiếp tục trau dồi ngoại ngữ, kỹ năng phân tích dữ liệu cơ bản và quản lý dự án để tự tin tham gia các chương trình thực tập và dự án cộng đồng."
  }
];

export default function JourneyTimeline() {
  return (
    <section className="section journey-section" id="hanh-trinh" aria-labelledby="journey-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="down">
            <p className="section-tag mono">Học vấn &amp; Quá trình trưởng thành</p>
            <h2 className="section-heading" id="journey-heading">
              Hành trình tại Nhân văn – Đại học Quốc gia Hà Nội
            </h2>
          </div>
        </div>

        <div className="journey-grid">
          <div className="journey-sticky">
            <TiltCard className="journey-summary-card" reveal="left">
              <div className="journey-crest mono" aria-hidden="true">
                USSH · VNU
              </div>
              <h3 className="journey-summary-title">
                Từ giảng đường Khoa học quản lý đến không gian công nghệ số
              </h3>
              <p className="journey-summary-text">
                Mỗi học phần là một mảnh ghép giúp mình hiểu sâu hơn cách tổ chức vận hành và cách
                công nghệ hỗ trợ con người làm việc thông minh hơn.
              </p>

              <div className="journey-mini-stats">
                <div className="mini-stat">
                  <span className="mini-stat-val mono">04</span>
                  <span className="mini-stat-label">Chặng phát triển chính</span>
                </div>
                <div className="mini-stat">
                  <span className="mini-stat-val mono">100%</span>
                  <span className="mini-stat-label">Chủ động tự thực hành</span>
                </div>
              </div>

              <TransitionLink className="btn-pill btn-pill-white" href="/tong-ket/">
                <span>Xem trang Tổng kết</span>
                <span className="pill-arrow pill-arrow-accent" aria-hidden="true">↗</span>
              </TransitionLink>
            </TiltCard>
          </div>

          <ol className="timeline-cards">
            {MILESTONES.map((item, idx) => (
              <li
                className="timeline-card-wrap"
                key={item.title}
                data-reveal={idx % 2 === 0 ? "right" : "up"}
                style={{ "--reveal-delay": `${idx * 85}ms` }}
              >
                <TiltCard className="timeline-card">
                  <div className="timeline-card-top">
                    <span className="pill-tag mono">{item.badge}</span>
                    <span className="timeline-period mono">
                      0{idx + 1} · {item.period}
                    </span>
                  </div>
                  <h3 className="timeline-card-title">{item.title}</h3>
                  <p className="timeline-card-org">{item.org}</p>
                  <p className="timeline-card-desc">{item.desc}</p>
                </TiltCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
