'use client';
import { motion } from 'framer-motion';
import { useId } from 'react';

export const INK = '#3A2328';

/**
 * Periwinkle (nithya kalyani) from the Aval logo.
 * Petals unfold one by one, then the bloom keeps breathing; hover turns it.
 */
export function Periwinkle({
  size = 80, petal = '#D46BAE', eye = '#A92552', delay = 0, still = false, className = '',
}: { size?: number; petal?: string; eye?: string; delay?: number; still?: boolean; className?: string }) {
  const gid = useId().replace(/:/g, '');
  return (
    <motion.svg viewBox="-50 -50 100 100" width={size} height={size} className={`overflow-visible ${className}`} aria-hidden
      whileHover={{ rotate: 72 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
      <defs>
        <radialGradient id={gid} cx="0" cy="0" r="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={eye} />
          <stop offset=".18" stopColor={eye} />
          <stop offset=".38" stopColor={petal} />
          <stop offset="1" stopColor={petal} />
        </radialGradient>
      </defs>
      <motion.g
        animate={still ? undefined : { rotate: [-6, 8, -6], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}>
        <circle r="48" fill="none" />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.g key={i}
            initial={still ? false : { scale: 0, rotate: i * 72 - 60 }}
            whileInView={{ scale: 1, rotate: i * 72 }} viewport={{ once: true }}
            transition={{ delay: delay + i * 0.12, type: 'spring', stiffness: 90, damping: 11 }}>
            <circle r="46" fill="none" />
            <path d="M0 0 C -22 -8 -31 -39 -6 -45 C 17 -49 26 -27 11 -12 C 7 -6 3 -2 0 0Z" fill={`url(#${gid})`} stroke={INK} strokeOpacity=".6" strokeWidth="1.2" />
            <path d="M1 -5 Q 0 -24 -4 -39" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
            <path d="M3 -7 Q 8 -20 8 -32 M-2 -7 Q -11 -20 -15 -31" fill="none" stroke={INK} strokeOpacity=".2" strokeWidth=".7" />
          </motion.g>
        ))}
        <motion.g initial={still ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: delay + 0.7 }}>
          <circle r="5" fill="#F2D08A" stroke={INK} strokeWidth="1" />
          <circle r="1.8" fill={INK} />
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}

/** Leafy periwinkle plant: the stem draws itself, leaves pop, flowers bloom, then the whole plant sways. */
export function BotanicalSprig({
  className = '', flip = false, petal = '#E58FB8', delay = 0, darkBg = false,
}: { className?: string; flip?: boolean; petal?: string; delay?: number; darkBg?: boolean }) {
  const leafA = darkBg ? '#5C915B' : '#4F7A4A';
  const leafB = darkBg ? '#78AB71' : '#628F55';
  const stem = darkBg ? '#568B55' : '#3F6B40';
  const stroke = darkBg ? '#1D3324' : INK;
  const leaf = (d: string, vein: string, k: number, fill = leafA) => (
    <motion.g key={k} initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: delay + 0.6 + k * 0.12, type: 'spring' }}>
      <path d={d} fill={fill} stroke={stroke} strokeOpacity=".55" strokeWidth="1.3" />
      <path d={vein} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1" />
    </motion.g>
  );
  return (
    <svg viewBox="0 0 260 360" className={`overflow-visible ${className}`} aria-hidden style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <g className="animate-sway" style={{ transformBox: 'view-box', transformOrigin: '130px 360px' }}>
        <motion.path
          d="M130 360 C 128 290 150 240 140 180 C 132 130 160 90 190 58 M140 232 C 110 210 82 198 62 148 M142 182 C 170 162 200 164 220 132 M134 300 C 160 290 196 280 214 244"
          fill="none" stroke={stem} strokeWidth="3.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay, duration: 1.8, ease: 'easeInOut' }} />
        {leaf('M138 292 C 100 288 76 264 74 236 C 104 238 130 256 138 292Z', 'M134 286 Q 104 260 80 242', 0)}
        {leaf('M134 262 C 170 258 196 232 200 208 C 172 212 146 230 134 262Z', 'M138 256 Q 168 232 194 214', 1, leafB)}
        {leaf('M100 196 C 72 202 48 188 38 164 C 66 158 92 170 100 196Z', 'M96 192 Q 70 178 46 168', 2, leafB)}
        {leaf('M180 152 C 196 122 226 112 250 116 C 238 142 210 156 180 152Z', 'M186 148 Q 214 128 242 120', 3)}
        {leaf('M150 122 C 126 106 122 80 128 60 C 150 72 160 96 150 122Z', 'M148 116 Q 138 92 132 68', 4)}
        {leaf('M190 286 C 214 296 238 288 250 272 C 228 262 204 266 190 286Z', 'M196 284 Q 220 280 244 274', 5)}
        <motion.path d="M62 150 C 50 136 54 118 66 108 C 76 122 74 140 62 150Z" fill={petal} stroke={stroke} strokeOpacity=".45" strokeWidth="1.2"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: delay + 1.4 }} />
        <g transform="translate(145 12)"><Periwinkle size={94} petal={petal} delay={delay + 1.2} /></g>
        <g transform="translate(192 100)"><Periwinkle size={62} petal={petal} delay={delay + 1.6} /></g>
        <g transform="translate(188 214)"><Periwinkle size={52} petal="#D46BAE" delay={delay + 2} /></g>
      </g>
    </svg>
  );
}

/** Kolam lotus — dots and petals, slowly turning. */
export function KolamMandala({ className = '', color = '#B98A3A' }: { className?: string; color?: string }) {
  const dots: number[][] = [];
  for (let r = -4; r <= 4; r++) for (let c = -4; c <= 4; c++) if (Math.abs(r) + Math.abs(c) <= 5) dots.push([c * 20, r * 20]);
  return (
    <svg viewBox="-130 -130 260 260" className={className} aria-hidden>
      <g className="animate-spin-slow" style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }}>
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill={color} />)}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <g key={a} transform={`rotate(${a})`} fill="none" stroke={color}>
            <path d="M0 -14 C 16 -42 32 -62 0 -104 C -32 -62 -16 -42 0 -14Z" strokeWidth="1.1" />
            <path d="M0 -30 C 8 -48 14 -62 0 -86 C -14 -62 -8 -48 0 -30Z" strokeWidth=".8" />
            <circle cx="0" cy="-116" r="4" transform="rotate(22.5)" strokeWidth="1" />
          </g>
        ))}
        <circle r="110" fill="none" stroke={color} strokeWidth=".9" strokeDasharray="2 6" />
        <circle r="124" fill="none" stroke={color} strokeWidth=".7" />
        <circle r="62" fill="none" stroke={color} strokeWidth=".9" />
      </g>
    </svg>
  );
}

/** Looping kolam line that draws itself under headings. */
export function KolamDivider({ className = '', color = '#B98A3A' }: { className?: string; color?: string }) {
  const n = 7, gap = 40, w = (n - 1) * gap + 40;
  let d = 'M20 30';
  for (let i = 0; i < n - 1; i++) {
    const x = 20 + i * gap, y = i % 2 === 0 ? 4 : 56;
    d += ` C ${x + 10} ${y}, ${x + 30} ${y}, ${x + gap} 30`;
  }
  for (let i = n - 1; i > 0; i--) {
    const x = 20 + i * gap, y = i % 2 === 1 ? 4 : 56;
    d += ` C ${x - 10} ${y}, ${x - 30} ${y}, ${x - gap} 30`;
  }
  return (
    <svg viewBox={`0 0 ${w} 60`} className={className} aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <motion.circle key={i} cx={20 + i * gap} cy={30} r={3} fill={color} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} />
      ))}
      <motion.path d={d} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }} />
    </svg>
  );
}

/** Periwinkle petals drifting down (CSS animation, light on the browser). */
export function FallingPetals({ count = 12, className = '' }: { count?: number; className?: string }) {
  const colors = ['#D46BAE', '#E58FB8', '#E3B04B', '#F2B6D3'];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const size = 11 + ((i * 5) % 11);
        return (
          <svg key={i} className="petal" viewBox="0 0 20 28" width={size} height={size * 1.4}
            style={{ left: `${(i * 97) % 100}%`, animationDuration: `${11 + ((i * 7) % 9)}s`, animationDelay: `${-(i * 2.3)}s`, ['--drift' as string]: `${(i % 2 ? 1 : -1) * (40 + ((i * 13) % 90))}px` }}>
            <path d="M10 0 C 20 8 18 22 10 28 C 2 22 0 8 10 0Z" fill={colors[i % colors.length]} opacity=".85" />
            <path d="M10 4 Q 11 14 10 24" stroke="#fff" strokeOpacity=".5" strokeWidth="1" fill="none" />
          </svg>
        );
      })}
    </div>
  );
}

/** Butterfly that flutters around a small path. */
export function Butterfly({ size = 40, color = '#E3B04B', delay = 0, className = '' }: { size?: number; color?: string; delay?: number; className?: string }) {
  const wing = 'M0 0 C -6 -18 -26 -22 -24 -8 C -23 0 -10 2 0 0 C -12 2 -20 14 -12 17 C -5 19 -1 9 0 0Z';
  const flap = { animate: { scaleX: [1, 0.35, 1] }, transition: { duration: 0.55, repeat: Infinity, ease: 'easeInOut' as const } };
  return (
    <motion.div className={`pointer-events-none ${className}`} aria-hidden
      animate={{ x: [0, 22, -8, 16, 0], y: [0, -18, -4, -26, 0], rotate: [-8, 10, -4, 12, -8] }}
      transition={{ duration: 9, delay, repeat: Infinity, ease: 'easeInOut' }}>
      <svg viewBox="-30 -26 60 50" width={size} height={size * 0.83} className="overflow-visible">
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <motion.g {...flap} style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }}>
              <path d={wing} fill={color} stroke={INK} strokeWidth="1.2" />
              <circle cx="-16" cy="-9" r="3" fill="#fff" opacity=".7" />
              <circle cx="-9" cy="11" r="2" fill="#A92552" />
            </motion.g>
          </g>
        ))}
        <path d="M0 -8 L0 12 M0 -8 q-3 -8 -8 -10 M0 -8 q3 -8 8 -10" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

/** Thoranam: a swag of mango leaves and jasmine hung across the top of a section. */
export function Thoranam({ className = '' }: { className?: string }) {
  const n = 28;
  return (
    <svg viewBox="0 0 1400 90" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden>
      <path d={`M0 6 ${Array.from({ length: 7 }).map((_, i) => `Q ${i * 200 + 100} 34 ${i * 200 + 200} 6`).join(' ')}`} fill="none" stroke="#B98A3A" strokeWidth="2" />
      {Array.from({ length: n }).map((_, i) => {
        const x = i * 50 + 25;
        const sag = 6 + 28 * 2 * ((x % 200) / 200) * (1 - (x % 200) / 200);
        return (
          <g key={i} transform={`translate(${x} ${sag - 2})`}>
            <g className="animate-sway" style={{ transformBox: 'view-box', transformOrigin: '0px 0px', animationDelay: `${-i * 0.4}s` }}>
              {i % 2 === 0 ? (
                <>
                  <path d="M0 0 C 11 12 9 30 0 44 C -9 30 -11 12 0 0Z" fill={i % 4 === 0 ? '#4F7A4A' : '#628F55'} stroke={INK} strokeOpacity=".4" />
                  <path d="M0 3 L0 38" stroke="#fff" strokeOpacity=".35" />
                </>
              ) : (
                <>
                  <path d="M0 0 V22" stroke="#B98A3A" />
                  {[5, 11, 17].map((y) => <circle key={y} cy={y} r="3.4" fill="#FFFDF4" stroke="#B9A988" strokeWidth=".8" />)}
                  <circle cy="26" r="6" fill="#E8932F" stroke={INK} strokeOpacity=".35" />
                </>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** Four-point gold sparkle star echoing the brand lookbook poster. */
export function SparkleStar({ size = 18, color = '#C4933F', className = '' }: { size?: number; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 1 C12.7 8.4 15.6 11.3 23 12 C15.6 12.7 12.7 15.6 12 23 C11.3 15.6 8.4 12.7 1 12 C8.4 11.3 11.3 8.4 12 1 Z" fill={color} />
    </svg>
  );
}

/** Three playful burst ticks placed at the shoulder of script display words. */
export function BurstTicks({ color = '#9E194D', className = '' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" className={className} aria-hidden>
      <path d="M6 16 L9 5 M13 19 L22 10 M16 25 L28 22" stroke={color} strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Hand-drawn antique gold ribbon bow flanked by sweeping hairline arcs. */
export function BowFlourish({ color = '#B98A3A', className = '' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 360 44" className={className} fill="none" aria-hidden>
      <path d="M12 34 C64 16 118 14 158 18" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M348 34 C296 16 242 14 202 18" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M180 18 C170 4 156 8 159 17 C161 23 173 21 180 18 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M180 18 C190 4 204 8 201 17 C199 23 187 21 180 18 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M179 19 C174 28 168 35 162 40 M181 19 C186 28 192 35 198 40" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
