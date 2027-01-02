"use client";

import MagneticLink from "@/components/MagneticLink";
import TransitionLink from "@/components/TransitionLink";

const FAQS = [
  {
    q: "Vì sao Lưu Bích Hương chọn học ngành Khoa học quản lý tại Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội?",
    a: "Vì mình yêu thích sự giao thoa giữa tư duy tổ chức khoa học và sự thấu hiểu con người. Môi trường Nhân văn giúp mình nhìn bài toán quản lý một cách toàn diện, linh hoạt và giàu tính thực tiễn."
  },
  {
    q: "Môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo mang lại giá trị gì cho sinh viên Khoa học quản lý?",
    a: "Trong bối cảnh chuyển đổi số, người làm quản lý cần biết tổ chức dữ liệu, sử dụng công cụ cộng tác trực tuyến, bảo vệ thông tin và trình bày ý tưởng trực quan. Môn học này chính là cầu nối trực tiếp cho những kỹ năng đó."
  },
  {
    q: "Portfolio Kỹ thuật số này sẽ được cập nhật như thế nào?",
    a: "Mình sẽ cập nhật liên tục các bài tập thực hành, ghi chú học thuật và sản phẩm nhóm trong suốt học kỳ để thầy cô và bạn bè có thể xem bất kỳ lúc nào qua một đường link duy nhất."
  },
  {
    q: "Phong cách làm việc của mình khi tham gia dự án nhóm là gì?",
    a: "Chủ động trao đổi sớm, phân chia đầu việc rõ ràng, tôn trọng tiến độ chung và luôn dành thời gian trau chuốt khâu trình bày cuối cùng."
  }
];

export default function AboutFaq() {
  return (
    <>
      <section className="section about-faq-section" id="cau-hoi" aria-labelledby="faq-heading">
        <div className="container faq-layout">
          <div data-reveal="left">
            <p className="section-tag mono">Hỏi nhanh · Đáp gọn</p>
            <h2 className="section-heading" id="faq-heading">
              Vài điều bạn có thể muốn biết thêm
            </h2>
            <p className="faq-lead">
              Một vài chia sẻ ngắn gọn về cách mình nhìn nhận ngành học và mục tiêu xây dựng trang
              Portfolio cá nhân này.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => (
              <details
                className="faq-item"
                key={item.q}
                open={idx === 0}
                data-reveal="right"
                style={{ "--reveal-delay": `${idx * 80}ms` }}
              >
                <summary className="faq-question">
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band-section" aria-labelledby="about-closing-heading">
        <div className="band-card band-card-with-portrait" data-reveal="zoom">
          <div className="band-inner">
            <p className="band-tag mono" data-reveal="down" style={{ "--reveal-delay": "80ms" }}>Tiếp tục khám phá</p>
            <h2 className="band-statement" id="about-closing-heading" data-reveal="blur" style={{ "--reveal-delay": "150ms" }}>
              Xem các bài tập thực hành và chặng tổng kết của Lưu Bích Hương.
            </h2>
            <div className="band-actions" data-reveal="up" style={{ "--reveal-delay": "230ms" }}>
              <MagneticLink className="btn-pill btn-pill-dark" href="/du-an/">
                <span>Khám phá Dự án</span>
                <span className="pill-arrow pill-arrow-white" aria-hidden="true">↗</span>
              </MagneticLink>
              <TransitionLink className="band-link" href="/tong-ket/">
                Xem trang Tổng kết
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
