"use client";

import { useState } from "react";
import TiltCard from "@/components/TiltCard";

const STAGES = [
  {
    step: "01",
    timeframe: "Giai đoạn 1",
    title: "Khảo sát đề bài & Xác định mục tiêu",
    summary:
      "Đọc kỹ yêu cầu học phần, khoanh vùng đối tượng người xem (giảng viên, bạn học) và xác định câu hỏi trọng tâm cần giải quyết trước khi mở bất kỳ công cụ nào.",
    deliverables: [
      "Bản tóm tắt yêu cầu & tiêu chí chấm điểm",
      "Sơ đồ các đầu việc ưu tiên theo mức độ quan trọng",
      "Nguồn tài liệu học thuật đã kiểm chứng"
    ],
    quote: "Hiểu đúng bài toán ngay từ ngày đầu giúp tiết kiệm một nửa thời gian chỉnh sửa về sau."
  },
  {
    step: "02",
    timeframe: "Giai đoạn 2",
    title: "Lập cấu trúc & Phân bổ nguồn lực",
    summary:
      "Vận dụng tư duy Khoa học quản lý để chia bài tập thành các chương mục rõ ràng, phân công vai trò minh bạch trong nhóm và phác thảo bố cục trên giấy.",
    deliverables: [
      "Dàn ý chi tiết & bảng phân công trách nhiệm",
      "Lịch trình các mốc hoàn thành theo tuần",
      "Bản phác thảo cấu trúc trình bày ưu tiên dễ đọc"
    ],
    quote: "Một cấu trúc tốt khiến người đọc hiểu ý chính chỉ sau vài giây lướt mắt."
  },
  {
    step: "03",
    timeframe: "Giai đoạn 3",
    title: "Triển khai & Ứng dụng Công nghệ số",
    summary:
      "Chuyển hóa dàn ý thành sản phẩm thực tế bằng công cụ số phù hợp: văn bản chuẩn hóa, bảng tính dữ liệu, slide trực quan hoặc trang web tĩnh chạy mượt trên mọi thiết bị.",
    deliverables: [
      "Nội dung hoàn chỉnh, diễn đạt tự nhiên & chuẩn xác",
      "Đồ họa, biểu đồ và hiệu ứng tương tác có chủ đích",
      "Tối ưu hiển thị trên cả điện thoại và máy tính"
    ],
    quote: "Đẹp mắt đi đôi với dễ dùng — từng chi tiết nhỏ đều phục vụ trải nghiệm người xem."
  },
  {
    step: "04",
    timeframe: "Giai đoạn 4",
    title: "Kiểm định, Chia sẻ & Rút kinh nghiệm",
    summary:
      "Rà soát lỗi chính tả, độ tương phản, đường dẫn và tốc độ tải; xuất bản lên Netlify (netlify.app) để chia sẻ thuận tiện và ghi nhận góp ý để nâng cấp ở các bài tiếp theo.",
    deliverables: [
      "Kiểm tra hiển thị đa màn hình & không lỗi liên kết",
      "Lưu trữ tập trung trên Portfolio Kỹ thuật số",
      "Ghi chú bài học kinh nghiệm sau mỗi học phần"
    ],
    quote: "Mỗi bài tập hoàn thành là một viên gạch xây nên hồ sơ năng lực lâu dài."
  }
];

export default function ProcessRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];

  return (
    <section className="section process-section" id="quy-trinh" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="left">
            <p className="section-tag mono">Phương pháp làm việc · Cảm hứng từ tư duy thiết kế hiện đại</p>
            <h2 className="section-heading" id="process-heading">
              Quy trình 4 bước thực hiện mỗi bài tập
            </h2>
          </div>
        </div>

        <div className="process-grid">
          <div className="process-tabs" role="tablist" aria-label="4 giai đoạn làm việc">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`process-tab${isActive ? " is-active" : ""}`}
                  data-reveal="left"
                  style={{ "--reveal-delay": `${idx * 75}ms` }}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="process-tab-num">{stage.step}</span>
                  <span className="process-tab-body">
                    <span className="process-tab-time mono">{stage.timeframe}</span>
                    <span className="process-tab-title">{stage.title}</span>
                  </span>
                  <span className="process-tab-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          <div className="process-stage-wrap" aria-live="polite" data-reveal="right" style={{ "--reveal-delay": "120ms" }}>
            <TiltCard className="process-detail-card">
              <div key={current.step} className="tab-swap-reveal">
                <div className="process-detail-head">
                  <span className="process-big-step">{current.step}</span>
                  <span className="pill-tag pill-tag-dark mono">{current.timeframe}</span>
                </div>

                <h3 className="process-detail-title">{current.title}</h3>
                <p className="process-detail-summary">{current.summary}</p>

                <div className="process-deliverables">
                  <p className="process-deliv-label mono">Đầu ra cụ thể</p>
                  <ul className="process-deliv-list">
                    {current.deliverables.map((item) => (
                      <li key={item} className="process-deliv-item">
                        <span className="process-deliv-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <blockquote className="process-quote">“{current.quote}”</blockquote>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
