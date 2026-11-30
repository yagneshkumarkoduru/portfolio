import { useEffect, useRef, useState } from "react";

// Counts a figure up from zero the first time it scrolls into view.
// Only plain single-number values animate ("93.95%", "−41%", "3,506 cells");
// anything else ("10 / 10", "Optimal", "149 → 9") renders as-is.
const PATTERN = /^([+−-]?)(\d[\d,]*(?:\.\d+)?)(\D*)$/;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Tick({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(PATTERN);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || reducedMotion() || !("IntersectionObserver" in window)) return;
    const [, sign, digits, suffix] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const grouped = digits.includes(",");
    const fmt = (n: number) => {
      const s = n.toFixed(decimals);
      return grouped ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : s;
    };
    let raf = 0;
    let done = false;
    setShown(`${sign}${fmt(0)}${suffix}`);
    const io = new IntersectionObserver(
      (entries) => {
        if (done || !entries.some((e) => e.isIntersecting)) return;
        done = true;
        io.disconnect();
        let start = -1;
        const dur = 900;
        const step = (now: number) => {
          if (start < 0) start = now;
          const t = Math.min(1, Math.max(0, (now - start) / dur));
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(t < 1 ? `${sign}${fmt(target * eased)}${suffix}` : value);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setShown(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className={className}>
      <span aria-hidden="true" ref={ref}>{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
