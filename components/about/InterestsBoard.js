"use client";

import TiltCard from "@/components/TiltCard";

const INTERESTS = [
  {
    id: "books",
    sticker: "Đọc & Ghi chép",
    title: "Sách quản trị & phát triển tư duy",
    desc: "Thích ghi lại những ý hay bằng sơ đồ tư duy ngắn gọn để dễ nhớ và áp dụng vào đời sống sinh viên.",
    tone: "light",
    icon: (
      <svg viewBox="0 0 80 80" width="56" height="56" fill="none" aria-hidden="true">
        <rect x="14" y="16" width="24" height="48" rx="6" stroke="#0e0e0e" strokeWidth="2.2" />
        <rect x="42" y="16" width="24" height="48" rx="6" fill="#ff4d1f" fillOpacity="0.18" stroke="#ff4d1f" strokeWidth="2.2" />
        <line x1="20" y1="28" x2="32" y2="28" stroke="#0e0e0e" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="36" x2="30" y2="36" stroke="#0e0e0e" strokeWidth="2" strokeLinecap="round" />
        <line x1="48" y1="28" x2="60" y2="28" stroke="#ff4d1f" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: "design",
    sticker: "Thẩm mỹ số",
    title: "Bố cục tối giản & Thiết kế trình bày",
    desc: "Yêu thích những trang slide, poster và website gọn gàng, phối màu có cảm xúc và chuyển động mượt mà.",
    tone: "dark",
    icon: (
      <svg viewBox="0 0 80 80" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="32" cy="40" r="18" stroke="#fffaf5" strokeWidth="2.2" />
        <rect x="38" y="22" width="28" height="36" rx="8" fill="#ff4d1f" fillOpacity="0.28" stroke="#ff6233" strokeWidth="2.2" />
        <circle cx="52" cy="40" r="4" fill="#fffaf5" />
      </svg>
    )
  },
  {
    id: "community",
    sticker: "Kết nối Nhân văn",
    title: "Hoạt động sinh viên & Làm việc nhóm",
    desc: "Hào hứng với các buổi thảo luận, sự kiện câu lạc bộ và những cơ hội gặp gỡ bạn bè năng động quanh mình.",
    tone: "orange",
    icon: (
      <svg viewBox="0 0 80 80" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="28" cy="34" r="9" stroke="#0e0e0e" strokeWidth="2.2" />
        <circle cx="52" cy="34" r="9" stroke="#0e0e0e" strokeWidth="2.2" />
        <path d="M14 60 C16 49 38 49 40 60" stroke="#0e0e0e" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M40 60 C42 49 64 49 66 60" stroke="#0e0e0e" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: "explore",
    sticker: "Tò mò công nghệ",
    title: "Trải nghiệm công cụ số mới",
    desc: "Thường xuyên thử các ứng dụng ghi chú, trực quan hóa dữ liệu và công cụ hỗ trợ học tập thông minh.",
    tone: "stone",
    icon: (
      <svg viewBox="0 0 80 80" width="56" height="56" fill="none" aria-hidden="true">
        <polygon points="40,12 64,26 64,54 40,68 16,54 16,26" stroke="#0e0e0e" strokeWidth="2.2" />
        <circle cx="40" cy="40" r="9" fill="#ff4d1f" />
      </svg>
    )
  }
];

export default function InterestsBoard() {
  return (
    <section className="section interests-section" id="so-thich" aria-labelledby="interests-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="up">
            <p className="section-tag mono">Góc cảm hứng cá nhân</p>
            <h2 className="section-heading" id="interests-heading">
              Những điều nuôi dưỡng năng lượng mỗi ngày
            </h2>
          </div>
        </div>

        <div className="interests-grid">
          {INTERESTS.map((item, idx) => (
            <TiltCard
              className={`interest-card interest-tone-${item.tone}`}
              key={item.id}
              reveal={["left", "up", "down", "right"][idx % 4]}
              revealDelay={idx * 90}
            >
              <div className="interest-top">
                <div className="interest-icon-float">{item.icon}</div>
                <span className="interest-sticker mono">{item.sticker}</span>
              </div>
              <h3 className="interest-title">{item.title}</h3>
              <p className="interest-desc">{item.desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
