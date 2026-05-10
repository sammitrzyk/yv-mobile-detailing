"use client";

import { useEffect, useRef, useState } from "react";

type Stat =
  | { type: "count"; target: number; suffix: string; label: string }
  | { type: "text"; primary: string; label: string };

const stats: Stat[] = [
  { type: "count", target: 117, suffix: "+",  label: "Five-Star Reviews" },
  { type: "text",  primary: "5-Year",          label: "Ceramic Protection Available" },
  { type: "text",  primary: "20-Mile",         label: "Mobile Service Radius" },
  { type: "text",  primary: "Satisfaction",    label: "Guaranteed" },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return count;
}

function CountStat({ target, suffix, label, active }: { target: number; suffix: string; label: string; active: boolean }) {
  const count = useCountUp(target, 1400, active);
  return (
    <div className="stat-item">
      <div className="stat-number">
        {count}<span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function TextStat({ primary, label }: { primary: string; label: string }) {
  return (
    <div className="stat-item">
      <div className="stat-primary-text">{primary}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export function AnimatedStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="stats-strip" ref={ref}>
      <div className="stats-inner">
        {stats.map((s) =>
          s.type === "count"
            ? <CountStat key={s.label} target={s.target} suffix={s.suffix} label={s.label} active={active} />
            : <TextStat key={s.label} primary={s.primary} label={s.label} />
        )}
      </div>
    </div>
  );
}
