export default function RibbonMarquee() {
  const items = [
    "✨ Lưu Bích Hương · SBD 75",
    "🌸 Khoa học quản lý · USSH – VNU",
    "💻 Nhập môn Công nghệ số & Ứng dụng AI",
    "🎀 6/6 Bài tập hoàn thiện · Chỉn chu & Sáng tạo",
    "🌷 Portfolio Kỹ thuật số 2026"
  ];

  return (
    <div className="ribbon-marquee" aria-hidden="true">
      <div className="ribbon-track">
        {[...items, ...items].map((text, idx) => (
          <span key={idx} className="ribbon-item mono">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
