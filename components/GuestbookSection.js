"use client";

import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import { spawnHeartBurst } from "@/lib/confettiBurst";

const ROLE_FILTERS = ["Tất cả", "Giảng viên", "Bạn cùng lớp", "Khách ghé thăm"];

const ROLE_OPTIONS = [
  {
    value: "Giảng viên",
    icon: "👩‍🏫",
    badge: "Thầy / Cô",
    tone: "rose"
  },
  {
    value: "Bạn cùng lớp · Khoa học quản lý",
    icon: "🎓",
    badge: "QHX3 · Quản lý",
    tone: "amber"
  },
  {
    value: "Sinh viên Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội",
    icon: "🌸",
    badge: "USSH – VNU",
    tone: "mint"
  },
  {
    value: "Khách ghé thăm",
    icon: "✨",
    badge: "Bạn bè / Khách",
    tone: "sky"
  }
];

export default function GuestbookSection() {
  const [entries, setEntries] = useState([]);
  const [roleFilter, setRoleFilter] = useState("Tất cả");
  const [likedIds, setLikedIds] = useState({});
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState(ROLE_OPTIONS[1].value);
  const [roleOpen, setRoleOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/guestbook")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.entries)) setEntries(data.entries);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!author.trim() || !message.trim() || submitting) return;
    setSubmitting(true);
    setStatus("");

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, role, message })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Không gửi được lời nhắn.");
      } else if (data.entry) {
        setEntries((prev) => [data.entry, ...prev]);
        setAuthor("");
        setMessage("");
        setStatus("Đã lưu lời nhắn của bạn lên server!");
      }
    } catch {
      setStatus("Lỗi kết nối server, vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikeEntry = async (id, event) => {
    if (likedIds[id]) return;
    spawnHeartBurst(event.currentTarget);
    setLikedIds((prev) => ({ ...prev, [id]: true }));
    setEntries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, likes: (item.likes || 0) + 1 } : item))
    );
    try {
      await fetch("/api/guestbook", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
    } catch {
      // Giữ trạng thái lạc quan
    }
  };

  const visibleEntries = entries.filter((entry) => {
    if (roleFilter === "Tất cả") return true;
    return (entry.role || "").toLowerCase().includes(roleFilter.toLowerCase());
  });

  return (
    <section className="section guestbook-section" id="luu-but" aria-labelledby="guestbook-heading">
      <div className="container">
        <div className="section-top-line">
          <div data-reveal="left">
            <p className="section-tag mono">Tương tác trực tiếp · API Server</p>
            <h2 className="section-heading guestbook-heading" id="guestbook-heading">
              Gửi lời nhắn &amp; góp ý cho Bích&nbsp;Hương
            </h2>
          </div>
          <span className="pill-tag mono" data-reveal="zoom" style={{ "--reveal-delay": "120ms" }}>{entries.length} lời nhắn đã lưu</span>
        </div>

        <div className="guestbook-grid">
          <form className="guestbook-form" onSubmit={handleSubmit} data-reveal="left" style={{ "--reveal-delay": "100ms" }}>
            <div className="form-field">
              <label className="mono form-label" htmlFor="gb-author">
                Tên của bạn *
              </label>
              <input
                id="gb-author"
                className="form-input"
                type="text"
                required
                maxLength={60}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>

            <div className="form-field role-picker-field">
              <label className="mono form-label" id="gb-role-label">
                Vai trò
              </label>
              <div className={`role-picker${roleOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="form-input role-picker-trigger"
                  aria-haspopup="listbox"
                  aria-expanded={roleOpen}
                  aria-labelledby="gb-role-label"
                  onClick={() => setRoleOpen((v) => !v)}
                >
                  <span className="role-picker-current">
                    <span aria-hidden="true">
                      {(ROLE_OPTIONS.find((o) => o.value === role) || ROLE_OPTIONS[1]).icon}
                    </span>
                    <span className="role-picker-text">{role}</span>
                  </span>
                  <span className="role-picker-chevron" aria-hidden="true">
                    {roleOpen ? "▴" : "▾"}
                  </span>
                </button>

                {roleOpen ? (
                  <ul className="role-picker-menu" role="listbox" aria-labelledby="gb-role-label">
                    {ROLE_OPTIONS.map((opt) => {
                      const isSelected = role === opt.value;
                      return (
                        <li key={opt.value} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            className={`role-picker-option role-tone-${opt.tone}${isSelected ? " is-selected" : ""}`}
                            onClick={() => {
                              setRole(opt.value);
                              setRoleOpen(false);
                            }}
                          >
                            <span className="role-option-main">
                              <span className="role-option-icon" aria-hidden="true">{opt.icon}</span>
                              <span className="role-option-label">{opt.value}</span>
                            </span>
                            <span className="role-option-badge mono">{opt.badge}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
            </div>

            <div className="form-field">
              <label className="mono form-label" htmlFor="gb-message">
                Lời nhắn hoặc nhận xét *
              </label>
              <textarea
                id="gb-message"
                className="form-input form-textarea"
                rows={4}
                required
                maxLength={400}
                placeholder="Chia sẻ cảm nhận về Portfolio hoặc góp ý cho các bài tập của mình..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-pill btn-pill-accent" disabled={submitting}>
                <span>{submitting ? "Đang gửi..." : "Gửi lời nhắn"}</span>
                <span className="pill-arrow" aria-hidden="true">↗</span>
              </button>
              {status ? <p className="form-status mono" role="status">{status}</p> : null}
            </div>
          </form>

          <div className="guestbook-list">
            <div className="guestbook-filter-row" role="tablist" aria-label="Lọc lời nhắn theo vai trò">
              {ROLE_FILTERS.map((rf) => (
                <button
                  key={rf}
                  type="button"
                  role="tab"
                  aria-selected={roleFilter === rf}
                  className={`filter-pill${roleFilter === rf ? " is-active" : ""}`}
                  onClick={() => setRoleFilter(rf)}
                >
                  {rf}
                </button>
              ))}
            </div>

            {visibleEntries.length === 0 ? (
              <p className="mono works-empty">Chưa có lời nhắn nào thuộc nhóm “{roleFilter}”.</p>
            ) : (
              visibleEntries.map((entry, idx) => (
                <TiltCard
                  className="guestbook-card"
                  key={entry.id}
                  reveal="right"
                  revealDelay={Math.min(idx, 5) * 90}
                >
                  <div className="guestbook-card-top">
                    <div>
                      <p className="guestbook-author">{entry.author}</p>
                      <p className="guestbook-role mono">{entry.role}</p>
                    </div>
                    <div className="guestbook-card-meta">
                      <span className="mono guestbook-date">{entry.createdAt}</span>
                      <button
                        type="button"
                        className={`like-btn mono guestbook-like-btn${likedIds[entry.id] ? " is-liked" : ""}`}
                        onClick={(e) => handleLikeEntry(entry.id, e)}
                        aria-label={`Thích lời nhắn của ${entry.author}`}
                      >
                        ♥ {entry.likes || 0}
                      </button>
                    </div>
                  </div>
                  <p className="guestbook-msg">{entry.message}</p>
                </TiltCard>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
