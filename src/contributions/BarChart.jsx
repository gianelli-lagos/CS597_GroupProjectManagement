import { useEffect, useMemo, useState } from "react";

// simple svg bar chart, based on the 21st.dev bar chart
const WIDTH = 600;
const HEIGHT = 220;
const n = (v) => Math.round(v * 100) / 100;

function barPath(x, y, w, h, radius) {
  if (w <= 0 || h <= 0) return "";
  const r = Math.max(0, Math.min(radius, w / 2, h));
  return `M${n(x)} ${n(y + h)} L${n(x)} ${n(y + r)} A${r} ${r} 0 0 1 ${n(x + r)} ${n(y)} L${n(x + w - r)} ${n(y)} A${r} ${r} 0 0 1 ${n(x + w)} ${n(y + r)} L${n(x + w)} ${n(y + h)} Z`;
}

export default function BarChart({ data, labels, name = "Contributions", color = "var(--color-brand)" }) {
  const [plot, setPlot] = useState(null);
  const [width, setWidth] = useState(WIDTH);
  const [active, setActive] = useState(0);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    if (!plot || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => e.contentRect.width && setWidth(e.contentRect.width));
    ro.observe(plot);
    return () => ro.disconnect();
  }, [plot]);

  const bars = useMemo(() => {
    const max = Math.max(1, ...data);
    const room = 22; // space above the tallest bar for the value label
    const band = width / data.length;
    const thickness = Math.min(band * 0.6, 96);
    return data.map((value, i) => {
      const h = (value / max) * (HEIGHT - room);
      const x = i * band + (band - thickness) / 2;
      return { value, center: x + thickness / 2, tip: HEIGHT - h, d: barPath(x, HEIGHT - h, thickness, h, 4) };
    });
  }, [data, width]);

  if (!bars.length) return null;
  const idx = Math.min(active, bars.length - 1);
  const select = (i) => setActive(Math.min(Math.max(i, 0), bars.length - 1));

  const onPointer = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setEngaged(true);
    select(Math.floor(((e.clientX - box.left) / box.width) * bars.length));
  };
  const onKeyDown = (e) => {
    const moves = { ArrowLeft: idx - 1, ArrowDown: idx - 1, ArrowRight: idx + 1, ArrowUp: idx + 1, Home: 0, End: bars.length - 1 };
    if (moves[e.key] === undefined) return;
    e.preventDefault();
    setEngaged(true);
    select(moves[e.key]);
  };

  return (
    <div className="w-full select-none">
      <div
        ref={setPlot}
        role="slider"
        tabIndex={0}
        aria-label={`${name} per member`}
        aria-valuemin={1}
        aria-valuemax={bars.length}
        aria-valuenow={idx + 1}
        aria-valuetext={`${labels[idx]}: ${bars[idx].value}`}
        className="relative w-full rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
        style={{ height: HEIGHT }}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={() => setEngaged(false)}
        onKeyDown={onKeyDown}
      >
        <svg aria-hidden="true" viewBox={`0 0 ${n(width)} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {bars.map((b, i) => (
            <path key={i} d={b.d} fill={color} className="transition-opacity" opacity={engaged && i !== idx ? 0.4 : 1} />
          ))}
          <line x1="0" x2={n(width)} y1={HEIGHT} y2={HEIGHT} stroke="#e2e8f0" vectorEffect="non-scaling-stroke" />
        </svg>
        {bars.map((b, i) => (
          <span key={i} aria-hidden="true" className="pointer-events-none absolute text-sm font-semibold tabular-nums"
            style={{ left: `${(b.center / width) * 100}%`, top: b.tip, transform: "translate(-50%, calc(-100% - 4px))" }}>
            {b.value}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="relative mt-2 h-5">
        {bars.map((b, i) => (
          <span key={i} className="absolute -translate-x-1/2 text-sm text-slate-600" style={{ left: `${(b.center / width) * 100}%` }}>
            {labels[i]}
          </span>
        ))}
      </div>
    </div>
  );
}
