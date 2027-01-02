export function spawnHeartBurst(originEl) {
  if (typeof document === "undefined" || !originEl) return;
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const glyphs = ["💖", "✨", "🌸", "⭐", "🌷"];

  for (let i = 0; i < 10; i += 1) {
    const node = document.createElement("span");
    node.className = "heart-burst-particle";
    node.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
    const dist = 34 + Math.random() * 34;
    node.style.left = `${cx}px`;
    node.style.top = `${cy}px`;
    node.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
    node.style.setProperty("--by", `${Math.sin(angle) * dist - 18}px`);
    document.body.appendChild(node);
    window.setTimeout(() => node.remove(), 700);
  }
}
