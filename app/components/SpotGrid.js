"use client";

// Cursor-follow glow for any child with class "card". Pure CSS vars, no re-renders.
export function spot(e) {
  const card = e.target.closest?.(".card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function SpotGrid({ className = "", children }) {
  return (
    <div className={className} onMouseMove={spot}>
      {children}
    </div>
  );
}
