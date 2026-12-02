'use client';
import { useState } from 'react';
import { inr } from '@/lib/format';

/** Daily revenue — single series bar chart with per-bar hover tooltip. */
export function SalesChart({ data }: { data: { label: string; value: number; orders: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720, H = 220, pad = { l: 48, r: 8, t: 12, b: 28 };
  const max = Math.max(1000, ...data.map((d) => d.value));
  const nice = Math.ceil(max / 1000) * 1000;
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const slot = iw / data.length;
  const bw = Math.max(4, Math.min(22, slot - 2)); // ≥2px gap between bars
  const ticks = [0, 0.5, 1].map((f) => Math.round(nice * f));
  const y = (v: number) => pad.t + ih - (v / nice) * ih;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Daily revenue for the last 14 days">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#E5DEC9" strokeWidth="1" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6E6268">{t >= 1000 ? `₹${t / 1000}k` : `₹${t}`}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + i * slot + (slot - bw) / 2;
          const h = Math.max(d.value > 0 ? 2 : 0, (d.value / nice) * ih);
          const top = pad.t + ih - h;
          const r = Math.min(4, bw / 2, h);
          return (
            <g key={d.label} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {/* generous hit target */}
              <rect x={pad.l + i * slot} y={pad.t} width={slot} height={ih} fill="transparent" />
              {h > 0 && (
                <path
                  d={`M${x} ${pad.t + ih} V${top + r} Q${x} ${top} ${x + r} ${top} H${x + bw - r} Q${x + bw} ${top} ${x + bw} ${top + r} V${pad.t + ih} Z`}
                  fill="#D36CA9" opacity={hover === null || hover === i ? 1 : 0.45} style={{ transition: 'opacity .2s' }}
                />
              )}
              {(i % 2 === 0 || data.length <= 8) && (
                <text x={pad.l + i * slot + slot / 2} y={H - 8} textAnchor="middle" fontSize="10.5" fill="#6E6268">{d.label}</text>
              )}
            </g>
          );
        })}
        <line x1={pad.l} x2={W - pad.r} y1={pad.t + ih} y2={pad.t + ih} stroke="#261C22" strokeOpacity=".4" />
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xs bg-ink px-3 py-2 text-xs text-cream shadow-lg"
          style={{ left: `${((pad.l + hover * slot + slot / 2) / W) * 100}%`, top: `${(y(data[hover].value) / H) * 100}%`, marginTop: -8 }}>
          <p className="font-medium">{data[hover].label}</p>
          <p>{inr(data[hover].value)} · {data[hover].orders} order{data[hover].orders === 1 ? '' : 's'}</p>
        </div>
      )}
    </div>
  );
}
