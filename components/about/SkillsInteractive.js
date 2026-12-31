"use client";

import { useState } from "react";
import TiltCard from "@/components/TiltCard";

const SKILL_GROUPS = [
  {
    id: "management",
    label: "Quản lý & Tổ chức",
    intro: "Bộ kỹ năng nền tảng từ chuyên ngành Khoa học quản lý giúp mình triển khai công việc có đầu đuôi và phối hợp nhóm ăn ý.",
    items: [
      {
        name: "Lập kế hoạch & Phân bổ thời gian",
        level: 0.88,
        tag: "Cốt lõi",
        detail: "Chia nhỏ bài tập lớn thành các mốc cụ thể theo tuần, giữ nhịp độ học đều đặn và hạn chế trễ hạn."
      },
      {
        name: "Điều phối & Làm việc nhóm",
        level: 0.84,
        tag: "Cộng tác",
        detail: "Phân công đầu việc rõ người – rõ hạn, tổng hợp ý kiến đóng góp và thống nhất tiêu chuẩn trình bày chung."
      },
      {
        name: "Phân tích vấn đề & Tổng hợp tài liệu",
        level: 0.82,
        tag: "Nghiên cứu",
        detail: "Đọc chọn lọc tài liệu học thuật, tóm tắt luận điểm ngắn gọn và lập dàn ý logic cho tiểu luận."
      }
    ]
  },
  {
    id: "digital",
    label: "Công nghệ & Công cụ số",
    intro: "Các công cụ mình rèn luyện trong học phần Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo để tăng tốc hiệu suất học tập và trình bày.",
    items: [
      {
        name: "Không gian làm việc & Lưu trữ đám mây",
        level: 0.9,
        tag: "Hằng ngày",
        detail: "Tổ chức thư mục Google Workspace, Notion và triển khai web lên Netlify (netlify.app) khoa học để chia sẻ tài liệu chỉ bằng một liên kết."
      },
      {
        name: "Trình bày trực quan & Web tĩnh",
        level: 0.8,
        tag: "Sáng tạo",
        detail: "Thiết kế slide mạch lạc, biểu đồ trực quan và trang Portfolio web tĩnh thân thiện trên cả điện thoại lẫn máy tính."
      },
      {
        name: "An toàn thông tin & Đạo đức số",
        level: 0.86,
        tag: "Chuẩn mực",
        detail: "Kiểm chứng độ tin cậy của nguồn tin, bảo vệ tài khoản cá nhân và trích dẫn tài liệu đúng quy chuẩn học thuật."
      }
    ]
  },
  {
    id: "soft",
    label: "Giao tiếp & Sáng tạo",
    intro: "Sự linh hoạt, cởi mở và tinh thần chỉn chu giúp mình tự tin hơn khi thuyết trình và kết nối trong môi trường đại học.",
    items: [
      {
        name: "Thuyết trình & Kể chuyện bằng nội dung",
        level: 0.85,
        tag: "Biểu đạt",
        detail: "Biến chủ đề lý thuyết thành câu chuyện có mở – thân – kết rõ ràng, giữ được sự chú ý của người nghe."
      },
      {
        name: "Viết lách mạch lạc & Biên tập",
        level: 0.88,
        tag: "Ngôn từ",
        detail: "Diễn đạt ngắn gọn, tự nhiên, tránh rườm rà và luôn đặt trải nghiệm của người đọc lên hàng đầu."
      },
      {
        name: "Tự học & Thích ứng nhanh",
        level: 0.9,
        tag: "Năng động",
        detail: "Chủ động tìm tài liệu mới, thử nghiệm công cụ mới và rút kinh nghiệm sau từng phản hồi của giảng viên."
      }
    ]
  }
];

export default function SkillsInteractive() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const currentGroup = SKILL_GROUPS.find((g) => g.id === activeId) || SKILL_GROUPS[0];

  return (
    <section className="section skills-interactive-section" id="ky-nang" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="left">
            <p className="section-tag mono">Năng lực &amp; Công cụ</p>
            <h2 className="section-heading" id="skills-heading">
              Kỹ năng đang rèn luyện mỗi ngày
            </h2>
          </div>

          <div className="works-filters" role="tablist" aria-label="Nhóm kỹ năng" data-reveal="right" style={{ "--reveal-delay": "100ms" }}>
            {SKILL_GROUPS.map((group) => {
              const selected = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`filter-pill${selected ? " is-active" : ""}`}
                  onClick={() => setActiveId(group.id)}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="skills-group-intro" key={activeId} data-reveal="blur">{currentGroup.intro}</p>

        <div className="skills-3d-grid">
          {currentGroup.items.map((skill, idx) => (
            <TiltCard
              className="skill-3d-card"
              key={`${activeId}-${skill.name}`}
              reveal={idx === 0 ? "left" : idx === 1 ? "zoom" : "right"}
              revealDelay={idx * 95}
            >
              <div className="skill-3d-top">
                <span className="pill-tag mono">{skill.tag}</span>
                <span className="skill-pct mono">{Math.round(skill.level * 100)}%</span>
              </div>
              <h3 className="skill-3d-title">{skill.name}</h3>
              <p className="skill-3d-detail">{skill.detail}</p>
              <div className="skill-meter" aria-hidden="true">
                <span
                  className="skill-meter-fill"
                  style={{ transform: `scaleX(${skill.level})` }}
                />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
