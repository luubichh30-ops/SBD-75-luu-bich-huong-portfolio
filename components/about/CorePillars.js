"use client";

import TiltCard from "@/components/TiltCard";

const PILLARS = [
  {
    id: "pillar-system",
    number: "01",
    tag: "Tư duy hệ thống",
    title: "Quản lý tốt bắt đầu từ cách sắp xếp vấn đề rõ ràng",
    theme: "cream",
    thesis:
      "Học ngành Khoa học quản lý giúp mình nhìn thấy mối liên kết giữa mục tiêu, nguồn lực và con người. Trước khi bắt tay vào bất kỳ bài tập hay kế hoạch nhóm nào, mình luôn chia nhỏ đầu việc, đặt ưu tiên và hình dung rõ kết quả đầu ra.",
    points: [
      "Lập cấu trúc bài làm mạch lạc từ mở đầu đến giải pháp",
      "Quản trị thời gian theo từng cột mốc thay vì làm dồn phút chót",
      "Lắng nghe góc nhìn đa chiều để điều phối nhóm hài hòa"
    ],
    sticker: "Hệ thống & Rõ ràng"
  },
  {
    id: "pillar-digital",
    number: "02",
    tag: "Năng lực số",
    title: "Công nghệ số là đòn bẩy để ý tưởng quản trị bước ra đời thực",
    theme: "obsidian",
    thesis:
      "Môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo mở ra cho mình cách tiếp cận hiện đại: dùng bảng tính, công cụ trực quan hóa dữ liệu, không gian làm việc trực tuyến và website tĩnh để biến kiến thức lý thuyết thành sản phẩm sống động, chia sẻ được ngay.",
    points: [
      "Số hóa tài liệu học tập gọn gàng, tra cứu nhanh trên mọi thiết bị",
      "Ứng dụng tư duy dữ liệu và bảo mật thông tin trong học thuật",
      "Xây dựng Portfolio cá nhân như một hồ sơ năng lực số lâu dài"
    ],
    sticker: "Tư duy Số · 2026"
  },
  {
    id: "pillar-human",
    number: "03",
    tag: "Con người & Cộng đồng",
    title: "Trưởng thành từ sự sẻ chia, gắn kết và tinh thần Nắng Hồng Nhân Văn",
    theme: "vermilion",
    thesis:
      "Bên cạnh giảng đường, hành trình đồng hành cùng Đội Thanh niên Vận động Hiến máu Trường Đại học Khoa học Xã hội và Nhân văn qua chương trình Nắng Hồng Nhân Văn giúp mình hiểu sâu hơn giá trị của tinh thần đồng đội, sự tận tâm và trách nhiệm với cộng đồng.",
    points: [
      "Rèn luyện khả năng điều phối, kết nối thành viên trong các hoạt động thiện nguyện",
      "Lan tỏa năng lượng tích cực, chỉn chu từ khâu chuẩn bị đến khi chương trình khép lại",
      "Giữ trái tim nhân ái và sự chủ động trong cả học tập lẫn hoạt động xã hội"
    ],
    sticker: "Nắng Hồng Nhân Văn"
  }
];

function PillarGraphic({ theme }) {
  if (theme === "cream") {
    return (
      <div className="pillar-photo-duo">
        <div className="pillar-photo-card pillar-photo-main">
          <img
            src="/images/work-management-task.jpg"
            alt="Minh họa Work Management Task - Sắp xếp công việc khoa học"
            className="pillar-photo-img"
          />
        </div>
        <div className="pillar-photo-card pillar-photo-sub">
          <img
            src="/images/concept-map.jpg"
            alt="Minh họa Concept Map - Tư duy hệ thống trực quan"
            className="pillar-photo-img"
          />
        </div>
      </div>
    );
  }
  if (theme === "obsidian") {
    return (
      <div className="pillar-photo-single">
        <div className="pillar-photo-card pillar-photo-obsidian">
          <img
            src="/images/digital-network.jpg"
            alt="Minh họa kết nối công nghệ số và quản trị dữ liệu"
            className="pillar-photo-img"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="pillar-photo-single">
      <div className="pillar-photo-card pillar-photo-vermilion">
        <img
          src="/images/nang-hong-nhan-van.jpg"
          alt="Tập thể Đội Thanh niên Vận động Hiến máu Trường Đại học Khoa học Xã hội và Nhân văn tại chương trình Nắng Hồng Nhân Văn"
          className="pillar-photo-img"
        />
      </div>
    </div>
  );
}

export default function CorePillars() {
  return (
    <section className="section about-pillars-section" id="luan-diem" aria-labelledby="pillars-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="left">
            <p className="section-tag mono">Giá trị cốt lõi</p>
            <h2 className="section-heading" id="pillars-heading">
              Cách mình tư duy, học tập và tạo dấu ấn
            </h2>
          </div>
          <p className="pillars-hint mono" data-reveal="right" style={{ "--reveal-delay": "100ms" }}>Di chuột lên từng khung để cảm nhận hiệu ứng 3D nổi khối</p>
        </div>

        <div className="pillars-stack">
          {PILLARS.map((pillar, idx) => (
            <div className="pillar-flip-item" key={pillar.id} data-reveal="flip">
              <TiltCard className={`pillar-card pillar-theme-${pillar.theme}${idx % 2 === 1 ? " pillar-reverse" : ""}`}>
                <div className="pillar-layout">
                  <div className="pillar-copy">
                    <div className="pillar-meta" data-reveal="down" style={{ "--reveal-delay": "60ms" }}>
                      <span className="pillar-num mono">{pillar.number}</span>
                      <span className="pillar-tag mono">{pillar.tag}</span>
                    </div>

                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-thesis" data-reveal="blur" style={{ "--reveal-delay": "140ms" }}>{pillar.thesis}</p>

                    <ul className="pillar-points">
                      {pillar.points.map((pt, ptIdx) => (
                        <li
                          key={pt}
                          className="pillar-point"
                          data-reveal={idx % 2 === 1 ? "right" : "left"}
                          style={{ "--reveal-delay": `${190 + ptIdx * 70}ms` }}
                        >
                          <span className="pillar-bullet" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pillar-visual-box" data-reveal="zoom" style={{ "--reveal-delay": "140ms" }}>
                    <div className="pillar-svg-float">
                      <PillarGraphic theme={pillar.theme} />
                    </div>
                    <span className="pillar-sticker mono">{pillar.sticker}</span>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
