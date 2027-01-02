"use client";

import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import TransitionLink from "./TransitionLink";
import ProjectLikeButton from "./ProjectLikeButton";
import RichHighlightText from "./RichHighlightText";
import { usePageTransition } from "./TransitionProvider";

const CATEGORIES = [
  "Tất cả",
  "Kỹ năng & Dữ liệu số",
  "Trí tuệ nhân tạo (AI)",
  "Hợp tác & Đạo đức số"
];

function WorkVisual({ theme, index, coverImage, title }) {
  if (coverImage) {
    return (
      <img
        className="work-artwork work-cover-img"
        src={coverImage}
        alt={`Ảnh minh họa ${title || `bài tập ${index}`}`}
        loading="lazy"
      />
    );
  }
  if (theme === "vermilion") {
    return (
      <svg className="work-artwork" viewBox="0 0 420 260" fill="none" aria-hidden="true">
        <rect x="28" y="24" width="364" height="212" rx="16" fill="#0e0e0e" fillOpacity="0.92" />
        <rect x="46" y="42" width="144" height="14" rx="7" fill="#fffaf5" fillOpacity="0.22" />
        <rect x="46" y="72" width="210" height="32" rx="8" fill="#fffaf5" />
        <rect x="46" y="114" width="150" height="14" rx="7" fill="#f4730f" />
        <circle cx="318" cy="134" r="52" stroke="#fffaf5" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="5 5" />
        <polygon points="318,92 354,113 354,155 318,176 282,155 282,113" stroke="#f4730f" strokeWidth="2" />
        <rect x="46" y="176" width="96" height="34" rx="17" fill="#f4730f" />
        <text x="358" y="54" fill="#fffaf5" fillOpacity="0.55" fontSize="13" fontFamily="monospace">{index}</text>
      </svg>
    );
  }
  if (theme === "obsidian") {
    return (
      <svg className="work-artwork" viewBox="0 0 420 260" fill="none" aria-hidden="true">
        <rect x="28" y="24" width="172" height="212" rx="16" fill="#fffaf5" />
        <rect x="214" y="24" width="178" height="98" rx="16" fill="#f4730f" />
        <rect x="214" y="136" width="178" height="100" rx="16" fill="#1d1c1a" stroke="#fffaf5" strokeOpacity="0.18" />
        <rect x="48" y="50" width="92" height="12" rx="6" fill="#0e0e0e" fillOpacity="0.25" />
        <rect x="48" y="76" width="128" height="16" rx="6" fill="#0e0e0e" />
        <rect x="48" y="106" width="110" height="10" rx="5" fill="#0e0e0e" fillOpacity="0.45" />
        <rect x="48" y="180" width="132" height="34" rx="10" fill="#ece9e3" />
        <circle cx="356" cy="58" r="16" fill="#0e0e0e" />
        <rect x="234" y="162" width="120" height="12" rx="6" fill="#fffaf5" fillOpacity="0.85" />
        <rect x="234" y="186" width="84" height="10" rx="5" fill="#f4730f" />
      </svg>
    );
  }
  if (theme === "cream") {
    return (
      <svg className="work-artwork" viewBox="0 0 420 260" fill="none" aria-hidden="true">
        <rect x="34" y="28" width="352" height="204" rx="18" fill="#0e0e0e" />
        <circle cx="122" cy="130" r="56" fill="#f4730f" fillOpacity="0.16" stroke="#f4730f" strokeWidth="2" />
        <path d="M122 96 L148 110 V134 C148 152 136 164 122 170 C108 164 96 152 96 134 V110 Z" stroke="#fffaf5" strokeWidth="2.2" />
        <path d="M111 131 L119 139 L135 122" stroke="#f4730f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="206" y="76" width="144" height="18" rx="6" fill="#fffaf5" />
        <rect x="206" y="110" width="122" height="12" rx="6" fill="#fffaf5" fillOpacity="0.35" />
        <rect x="206" y="134" width="136" height="12" rx="6" fill="#fffaf5" fillOpacity="0.24" />
        <rect x="206" y="168" width="86" height="24" rx="12" fill="#f4730f" />
      </svg>
    );
  }
  return (
    <svg className="work-artwork" viewBox="0 0 420 260" fill="none" aria-hidden="true">
      <rect x="28" y="24" width="364" height="212" rx="16" fill="#fffaf5" />
      <line x1="58" y1="196" x2="362" y2="196" stroke="#0e0e0e" strokeOpacity="0.18" strokeWidth="1.5" />
      <rect x="74" y="134" width="38" height="62" rx="8" fill="#ece9e3" />
      <rect x="132" y="96" width="38" height="100" rx="8" fill="#0e0e0e" />
      <rect x="190" y="64" width="38" height="132" rx="8" fill="#f4730f" />
      <rect x="248" y="108" width="38" height="88" rx="8" fill="#0e0e0e" />
      <rect x="306" y="80" width="38" height="116" rx="8" fill="#e98a33" />
      <circle cx="209" cy="48" r="7" fill="#0e0e0e" />
    </svg>
  );
}

export default function WorksShowcase({ showViewAllLink = true, allowCreate = false }) {
  const { navigateTo } = usePageTransition();
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState("");
  const [loading, setLoading] = useState(true);

  // Form thêm bài tập động trực tiếp lên server
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Kỹ năng & Dữ liệu số");
  const [summary, setSummary] = useState("");
  const [tools, setTools] = useState("");
  const [formMsg, setFormMsg] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (activeCategory !== "Tất cả") params.set("category", activeCategory);
    if (query.trim()) params.set("q", query.trim());

    setLoading(true);
    fetch(`/api/projects?${params.toString()}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data.projects) ? data.projects : [];
        setProjects(list);
        if (list.length && !list.some((p) => p.slug === selectedSlug)) {
          setSelectedSlug(list[0].slug);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [activeCategory, query]);

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setFormMsg("Đang lưu bài tập...");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, summary, tools })
      });
      const data = await res.json();
      if (!res.ok) {
        setFormMsg(data.error || "Không thể thêm bài tập.");
      } else if (data.project) {
        setProjects((prev) => [data.project, ...prev]);
        setSelectedSlug(data.project.slug);
        setTitle("");
        setSummary("");
        setTools("");
        setFormMsg("Đã thêm bài tập mới vào cơ sở dữ liệu!");
        setShowForm(false);
      }
    } catch {
      setFormMsg("Lỗi kết nối server.");
    }
  };

  const activeWork = projects.find((item) => item.slug === selectedSlug) || projects[0];

  const openProject = (slug, event) => {
    if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea")) {
      return;
    }
    navigateTo(`/du-an/${slug}`);
  };

  return (
    <section className="section works-section" id="works" aria-labelledby="works-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="left">
            <p className="section-tag mono">Bài tập &amp; Dự án động · Dữ liệu từ API</p>
            <h2 className="section-heading" id="works-heading">
              Khám phá sản phẩm thực hành
            </h2>
          </div>

          <div className="works-controls" data-reveal="right" style={{ "--reveal-delay": "100ms" }}>
            <input
              type="search"
              className="works-search"
              placeholder="Tìm bài tập hoặc công cụ..."
              aria-label="Tìm kiếm bài tập"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {allowCreate ? (
              <button
                type="button"
                className="filter-pill is-active"
                onClick={() => setShowForm((v) => !v)}
              >
                {showForm ? "Đóng form" : "+ Thêm bài tập"}
              </button>
            ) : null}
          </div>
        </div>

        <div className="works-filters works-filters-bar" role="tablist" aria-label="Lọc dự án theo nhóm" data-reveal="down" style={{ "--reveal-delay": "140ms" }}>
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`filter-pill${isSelected ? " is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {showForm ? (
          <form className="create-project-form" onSubmit={handleCreate}>
            <div className="create-project-grid">
              <div className="form-field">
                <label className="mono form-label" htmlFor="np-title">Tiêu đề bài tập *</label>
                <input
                  id="np-title"
                  className="form-input"
                  required
                  placeholder="Ví dụ: Phân tích quy trình quản trị nhóm"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label className="mono form-label" htmlFor="np-cat">Nhóm</label>
                <select
                  id="np-cat"
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Kỹ năng & Dữ liệu số">Kỹ năng &amp; Dữ liệu số</option>
                  <option value="Trí tuệ nhân tạo (AI)">Trí tuệ nhân tạo (AI)</option>
                  <option value="Hợp tác & Đạo đức số">Hợp tác &amp; Đạo đức số</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="mono form-label" htmlFor="np-summary">Mô tả ngắn *</label>
              <textarea
                id="np-summary"
                className="form-input form-textarea"
                rows={2}
                required
                placeholder="Mục tiêu và nội dung chính của bài tập..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="mono form-label" htmlFor="np-tools">Công cụ (cách nhau bằng dấu phẩy)</label>
              <input
                id="np-tools"
                className="form-input"
                placeholder="Notion, Canva, Google Sheets"
                value={tools}
                onChange={(e) => setTools(e.target.value)}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-pill btn-pill-accent">
                <span>Lưu bài tập lên server</span>
                <span className="pill-arrow" aria-hidden="true">↗</span>
              </button>
              {formMsg ? <span className="form-status mono">{formMsg}</span> : null}
            </div>
          </form>
        ) : null}

        {loading && projects.length === 0 ? (
          <p className="mono works-empty">Đang tải danh sách bài tập từ server...</p>
        ) : projects.length === 0 ? (
          <p className="mono works-empty">Không tìm thấy bài tập nào khớp từ khóa “{query}”.</p>
        ) : (
          <div className="works-grid">
            {projects.map((work, idx) => {
              const isActive = activeWork && activeWork.slug === work.slug;
              return (
                <div
                  className="work-card-slot"
                  key={work.slug}
                  role="link"
                  tabIndex={0}
                  aria-label={`Mở chi tiết dự án ${work.title}`}
                  data-reveal={idx % 2 === 0 ? "left" : "right"}
                  style={{ "--reveal-delay": `${(idx % 4) * 90}ms` }}
                  onClick={(e) => openProject(work.slug, e)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigateTo(`/du-an/${work.slug}`);
                    }
                  }}
                >
                  <TiltCard className={`work-card work-theme-${work.theme}${isActive ? " is-selected" : ""}`}>
                    <TransitionLink href={`/du-an/${work.slug}`} className="work-visual-wrap work-visual-link">
                      <WorkVisual
                        theme={work.theme}
                        index={work.index}
                        coverImage={work.coverImage}
                        title={work.title}
                      />
                      <span className="work-hover-pill mono" aria-hidden="true">
                        Mở trang chi tiết ↗
                      </span>
                    </TransitionLink>

                    <div className="work-content">
                      <div className="work-meta">
                        <span className="pill-tag mono">{work.category}</span>
                        <div className="work-live-stats">
                          {work.pageCount ? (
                            <span className="work-year mono">{work.pageCount} trang PDF</span>
                          ) : null}
                          <span className="work-year mono">{work.views || 0} xem</span>
                          <ProjectLikeButton slug={work.slug} initialLikes={work.likes || 0} />
                        </div>
                      </div>

                      {work.moduleCode ? (
                        <p className="work-module-line mono">{work.moduleCode}</p>
                      ) : null}

                      <h3 className="work-title">
                        <TransitionLink href={`/du-an/${work.slug}`}>{work.title}</TransitionLink>
                      </h3>
                      <p className="work-summary"><RichHighlightText text={work.summary} /></p>

                      <div className="work-footer-row">
                        <ul className="work-tools" aria-label="Công cụ sử dụng">
                          {work.tools.map((tool) => (
                            <li key={tool} className="mono work-tool-chip">
                              {tool}
                            </li>
                          ))}
                        </ul>

                        <div className="work-card-actions">
                          {work.pdfUrl ? (
                            <a
                              href={work.pdfUrl}
                              download={work.pdfFileName || true}
                              className="pdf-download-btn mono"
                            >
                              Tải PDF ↓
                            </a>
                          ) : null}
                          <button
                            type="button"
                            className="work-inspect-btn"
                            aria-expanded={isActive}
                            aria-controls="work-spotlight-panel"
                            onClick={() => setSelectedSlug(work.slug)}
                          >
                            {isActive ? "Đang tóm tắt" : "Tóm tắt"}
                          </button>
                          <TransitionLink className="work-open-link mono" href={`/du-an/${work.slug}`}>
                            Chi tiết ↗
                          </TransitionLink>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        )}

        {activeWork ? (
          <div className="work-spotlight" id="work-spotlight-panel" aria-live="polite" data-reveal="zoom">
            <div className="work-spotlight-head" data-reveal="down" style={{ "--reveal-delay": "80ms" }}>
              <div>
                <p className="section-tag mono">
                  {activeWork.moduleCode || `Góc nhìn quy trình · Bài tập ${activeWork.index}`}
                </p>
                <h3 className="work-spotlight-title">{activeWork.title}</h3>
              </div>
              <div className="work-spotlight-actions">
                {activeWork.pdfUrl ? (
                  <a
                    href={activeWork.pdfUrl}
                    download={activeWork.pdfFileName || true}
                    className="btn-pill btn-pill-dark"
                  >
                    <span>Tải file PDF ({activeWork.pageCount || ""} trang)</span>
                    <span className="pill-arrow pill-arrow-white" aria-hidden="true">↓</span>
                  </a>
                ) : null}
                <TransitionLink
                  className="btn-pill btn-pill-accent"
                  href={showViewAllLink ? `/du-an/${activeWork.slug}` : `/du-an/${activeWork.slug}`}
                >
                  <span>Xem chi tiết bài làm</span>
                  <span className="pill-arrow" aria-hidden="true">↗</span>
                </TransitionLink>
              </div>
            </div>

            <div className="work-spotlight-grid">
              <div className="spotlight-col" data-reveal="left" style={{ "--reveal-delay": "140ms" }}>
                <p className="spotlight-label mono">Cách thực hiện</p>
                <p className="spotlight-text"><RichHighlightText text={activeWork.process} /></p>
              </div>
              <div className="spotlight-col" data-reveal="right" style={{ "--reveal-delay": "220ms" }}>
                <p className="spotlight-label mono">Giá trị rút ra</p>
                <p className="spotlight-text"><RichHighlightText text={activeWork.outcome} /></p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
