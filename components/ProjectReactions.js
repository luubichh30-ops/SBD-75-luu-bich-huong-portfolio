"use client";

import { useState } from "react";
import { spawnHeartBurst } from "@/lib/confettiBurst";

const REACTIONS = [
  { key: "clear", emoji: "✨", label: "Bố cục rõ" },
  { key: "creative", emoji: "🎨", label: "Sáng tạo" },
  { key: "scientific", emoji: "📊", label: "Chuẩn khoa học" }
];

export default function ProjectReactions({ slug, initialReactions }) {
  const [counts, setCounts] = useState({
    clear: initialReactions?.clear || 0,
    creative: initialReactions?.creative || 0,
    scientific: initialReactions?.scientific || 0
  });
  const [picked, setPicked] = useState({});
  const [busyKey, setBusyKey] = useState("");

  const handleReact = async (key, event) => {
    if (busyKey) return;
    spawnHeartBurst(event.currentTarget);
    setBusyKey(key);
    setCounts((prev) => ({ ...prev, [key]: prev[key] + 1 }));
    setPicked((prev) => ({ ...prev, [key]: true }));
    try {
      const res = await fetch(`/api/projects/${slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reaction: key })
      });
      const data = await res.json();
      if (data?.project?.reactions) {
        setCounts({
          clear: data.project.reactions.clear || 0,
          creative: data.project.reactions.creative || 0,
          scientific: data.project.reactions.scientific || 0
        });
      }
    } catch {
      // Giữ trạng thái lạc quan nếu mạng chậm
    } finally {
      setBusyKey("");
    }
  };

  return (
    <div className="reaction-bar" aria-label="Đánh giá nhanh bài tập">
      <span className="reaction-bar-label mono">Đánh giá nhanh:</span>
      <div className="reaction-bar-list">
        {REACTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`reaction-pill mono${picked[item.key] ? " is-picked" : ""}`}
            onClick={(e) => handleReact(item.key, e)}
            disabled={busyKey === item.key}
          >
            <span aria-hidden="true">{item.emoji}</span>
            <span>{item.label}</span>
            <strong className="reaction-count">{counts[item.key]}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
