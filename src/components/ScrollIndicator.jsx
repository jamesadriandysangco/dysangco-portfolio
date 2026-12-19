import { useEffect, useState } from "react";

/** Thin light-grey scroll indicator on the right edge (phones and tablets only). */
export default function ScrollIndicator() {
  const [bar, setBar] = useState({ size: 0, offset: 0 });

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const doc = document.documentElement;
      const view = window.innerHeight;
      const total = doc.scrollHeight;
      if (total <= view + 1) {
        setBar({ size: 0, offset: 0 });
        return;
      }
      const size = Math.max(view / total, 0.06);
      const progress = Math.min(Math.max(window.scrollY / (total - view), 0), 1);
      setBar({ size, offset: progress * (1 - size) });
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  if (!bar.size) return null;

  return (
    <div
      aria-hidden="true"
      className="touch-only pointer-events-none fixed bottom-2 right-[3px] top-2 z-[55] w-[3px] rounded-full"
    >
      <div
        className="slide-thumb absolute left-0 w-full rounded-full"
        style={{ height: `${bar.size * 100}%`, top: `${bar.offset * 100}%` }}
      />
    </div>
  );
}
