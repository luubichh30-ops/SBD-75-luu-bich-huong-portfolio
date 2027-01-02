"use client";

import { useState } from "react";
import { spawnHeartBurst } from "@/lib/confettiBurst";

export default function ProjectLikeButton({ slug, initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleLike = async (event) => {
    if (loading) return;
    spawnHeartBurst(event.currentTarget);
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(slug)}`, {
        method: "PATCH"
      });
      if (res.ok) {
        const data = await res.json();
        if (data.project && typeof data.project.likes === "number") {
          setLikes(data.project.likes);
          setLiked(true);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      className={`like-pill${liked ? " is-liked" : ""}`}
      onClick={handleLike}
      disabled={loading}
      aria-label="Thả tim ủng hộ bài tập này"
    >
      <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
      <span className="mono">{likes}</span>
    </button>
  );
}
