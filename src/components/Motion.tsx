import type { ReactNode } from "react";

function setup(node: HTMLDivElement | null) {
  if (!node) return;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
    { threshold: 0.15 },
  );
  node.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  const move = (e: PointerEvent) => {
    node.style.setProperty("--mx", `${e.clientX}px`);
    node.style.setProperty("--my", `${e.clientY}px`);
  };
  window.addEventListener("pointermove", move);
  return () => { io.disconnect(); window.removeEventListener("pointermove", move); };
}

export function Motion({ children }: { children: ReactNode }) {
  return (
    <div ref={setup} className="relative overflow-x-clip">
      <div className="cursor-glow" aria-hidden />
      <div className="blob blob-a" aria-hidden />
      <div className="blob blob-b" aria-hidden />
      <div className="progress" />
      {children}
    </div>
  );
}
