'use client';
import { motion } from 'framer-motion';
import { createContext, useContext, useId } from 'react';

/** How a figure is feeling right now: speaking (lips move) or laughing (eyes smile). */
type Mood = { talking: boolean; laughing: boolean };
export const MoodContext = createContext<Mood>({ talking: false, laughing: false });

/*
 * Four women in a flat editorial illustration style: solid colour shapes, sharp fold shadows,
 * flowing hair and statement jewellery. All drawn on a 400 × 520 canvas.
 */
export type Look = 'saree' | 'kurta' | 'lehenga' | 'anarkali';

const GOLD = '#E8B04A';
const PEARL = '#FFF6E4';
const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' as const });
/* pivots are relative to the animated group itself: hang from its top, or grow from its base */
const FROM_TOP = { originX: 0.5, originY: 0 };
const FROM_BASE = { originX: 0.5, originY: 1 };

type Tone = { skin: string; shade: string; blush: string; hair: string; shine: string; lip: string };
const TONES: Record<Look, Tone> = {
  saree: { skin: '#C97A4A', shade: '#AC5F36', blush: '#E0603F', hair: '#3B1D1A', shine: '#6E3A2C', lip: '#A5172F' },
  kurta: { skin: '#D9925F', shade: '#BF7647', blush: '#E96A55', hair: '#1E1418', shine: '#4B343C', lip: '#B02A45' },
  lehenga: { skin: '#B96A42', shade: '#9C512F', blush: '#D9523F', hair: '#2A1512', shine: '#5C2F24', lip: '#94122C' },
  anarkali: { skin: '#E0A172', shade: '#C58257', blush: '#EC7561', hair: '#4A2418', shine: '#8A4A2E', lip: '#B52C40' },
};

/* ── background ── */
const BACK: Record<Look, [string, string]> = {
  saree: ['#FBE3D6', '#F4C3B8'],
  kurta: ['#E3EBD9', '#C3D3B4'],
  lehenga: ['#FBEBC8', '#F2D28C'],
  anarkali: ['#EEE0F0', '#D9BEDF'],
};

function Sprigs({ color }: { color: string }) {
  const flower = (x: number, y: number, r: number, d: number) => (
    <g transform={`translate(${x} ${y})`}>
      <motion.g animate={{ rotate: [0, 24, 0], scale: [1, 1.1, 1] }} transition={loop(5, d)}>
        <circle r={r * 1.1} fill="none" />
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy={-r * 0.58} rx={r * 0.42} ry={r * 0.56} fill={color} transform={`rotate(${a})`} />)}
        <circle r={r * 0.2} fill={GOLD} />
      </motion.g>
    </g>
  );
  return <>{flower(48, 86, 19, 0)}{flower(356, 132, 13, 1)}{flower(344, 46, 8, 2)}{flower(34, 190, 8, 1.5)}</>;
}

/* ── jewellery (kept still) ── */
function Chandbali({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.5" fill={GOLD} />
      <circle cx={x} cy={y + 20} r="13" fill={GOLD} />
      <circle cx={x} cy={y + 15} r="8" fill="#3B1D1A" opacity=".85" />
      <circle cx={x} cy={y + 16} r="3" fill={PEARL} />
      {[-12, -7, 0, 7, 12].map((d) => (
        <g key={d}><path d={`M${x + d} ${y + 30 - Math.abs(d) / 3} v7`} stroke={GOLD} strokeWidth="1.4" /><circle cx={x + d} cy={y + 40 - Math.abs(d) / 3} r="2.6" fill={PEARL} /></g>
      ))}
    </g>
  );
}
function Jhumka({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4" fill={GOLD} />
      <path d={`M${x} ${y} v10`} stroke={GOLD} strokeWidth="2" />
      <path d={`M${x - 11} ${y + 26} C ${x - 10} ${y + 6}, ${x + 10} ${y + 6}, ${x + 11} ${y + 26} Z`} fill={GOLD} />
      {[-8, -3, 3, 8].map((d) => <circle key={d} cx={x + d} cy={y + 30} r="2.4" fill={PEARL} />)}
    </g>
  );
}
function Hoop({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y + 14} r="13" fill="none" stroke={GOLD} strokeWidth="4" />
      <circle cx={x} cy={y + 29} r="3.4" fill={PEARL} />
    </g>
  );
}

/* ── a living flower tucked into the hair: it breathes, turns and sheds a petal now and then ── */
function HairFlower({ x, y, r = 22, color = '#E45F9F', delay = 0 }: { x: number; y: number; r?: number; color?: string; delay?: number }) {
  const { talking } = useContext(MoodContext);
  return (
    <g>
      <g transform={`translate(${x} ${y})`}>
        <path d={`M${-r * 0.5} ${r * 0.4} q ${-r} ${-r * 0.1} ${-r * 1.1} ${r * 0.6} q ${r * 0.7} ${r * 0.2} ${r * 1.1} ${-r * 0.6}Z`} fill="#3F7050" />
        <motion.g animate={{ rotate: [0, 22, -8, 0], scale: talking ? [1, 1.16, 1.02, 1.14, 1] : [1, 1.08, 1] }} transition={loop(talking ? 2.2 : 4.5, delay)}>
          <circle r={r * 1.15} fill="none" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} transform={`rotate(${a})`} d={`M0 0 C ${-r * 0.62} ${-r * 0.2} ${-r * 0.85} ${-r} ${-r * 0.12} ${-r * 1.08} C ${r * 0.55} ${-r * 1.15} ${r * 0.7} ${-r * 0.6} ${r * 0.3} ${-r * 0.3}Z`} fill={color} />
          ))}
          <circle r={r * 0.24} fill="#8E0F3C" /><circle r={r * 0.1} fill={GOLD} />
        </motion.g>
      </g>
      <motion.ellipse cx={x} cy={y} rx={r * 0.18} ry={r * 0.3} fill={color}
        initial={{ opacity: 0 }}
        animate={{ x: [0, 14, -4, 18], y: [0, 40, 90, 150], rotate: [0, 120, 240, 400], opacity: [0, 1, 0.8, 0] }}
        transition={{ duration: 4.2, delay: delay + 1, repeat: Infinity, repeatDelay: 2.5, ease: 'easeIn' }} />
    </g>
  );
}

/* ── head ── */
const FACE = 'M158 130 C158 94 176 78 202 78 C230 78 245 98 245 132 C245 167 232 195 212 208 C204 213 194 213 186 207 C169 194 158 165 158 130 Z';

function Neck({ t }: { t: Tone }) {
  return (
    <>
      <path d="M182 188 L179 240 C188 266 222 266 232 238 L224 188 Z" fill={t.skin} />
      <path d="M182 196 C192 216 214 216 224 198 L226 222 C213 236 192 233 181 218 Z" fill={t.shade} />
    </>
  );
}

function Mouth({ t }: { t: Tone }) {
  const { talking, laughing } = useContext(MoodContext);
  const open = talking ? [0.25, 1.15, 0.5, 1, 0.2, 0.85, 1.25, 0.35, 0.25] : laughing ? 1.2 : 0.78;
  return (
    <g>
      {/* open smile: grows and shrinks while she talks */}
      <motion.g style={FROM_TOP} initial={{ scaleY: 0.78 }} animate={{ scaleY: open, scaleX: talking ? [1, 0.9, 1.04, 0.92, 1] : 1 }}
        transition={talking ? { duration: 1.25, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.35 }}>
        <path d="M185 180 Q202 186 219 180 C218 192 211 199 202 199 C193 199 186 192 185 180 Z" fill="#6A0D1F" />
        <path d="M188 181.6 Q202 186.6 216 181.6 C215 186 210 188 202 188 C194 188 189 186 188 181.6 Z" fill="#FFFDF8" />
        <path d="M193 196 C196 190 208 190 211 196 C208 199 196 199 193 196 Z" fill="#E2646F" />
        <path d="M185 180 C187 193 194 200 202 200 C210 200 217 193 219 180" fill="none" stroke={t.lip} strokeWidth="3.6" strokeLinecap="round" />
      </motion.g>
      <path d="M184 180 C190 177 197 175 202 178.5 C207 175 214 177 220 180 Q202 187 184 180 Z" fill={t.lip} />
      {/* smile creases */}
      <path d="M183 176 q-3 4 0 8 M221 176 q3 4 0 8" fill="none" stroke={t.shade} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function Face({ t, bindi = true, blinkDelay = 0 }: { t: Tone; bindi?: boolean; blinkDelay?: number }) {
  const { talking, laughing } = useContext(MoodContext);
  return (
    <>
      <ellipse cx="159" cy="146" rx="8" ry="13" fill={t.skin} />
      <ellipse cx="245" cy="146" rx="8" ry="13" fill={t.shade} />
      <path d={FACE} fill={t.skin} />
      <path d="M234 96 C247 120 246 168 222 198 C216 205 208 210 200 212 C226 194 234 164 232 140 C231 122 236 110 234 96 Z" fill={t.shade} opacity=".55" />
      <motion.g animate={{ opacity: laughing || talking ? 0.75 : 0.45 }}>
        <ellipse cx="175" cy="164" rx="13" ry="9" fill={t.blush} />
        <ellipse cx="230" cy="164" rx="13" ry="9" fill={t.blush} />
      </motion.g>
      <motion.g animate={{ y: talking ? [0, -3.5, -1, -3, 0] : laughing ? -2.5 : 0 }} transition={talking ? loop(2.4) : { duration: 0.3 }}>
        <path d="M169 127 C176 118 189 117 196 123 M208 123 C215 117 228 118 235 127" fill="none" stroke="#2A1214" strokeWidth="3.4" strokeLinecap="round" />
      </motion.g>
      {laughing ? (
        /* eyes closed with joy */
        <path d="M174 144 Q185 132 196 144 M208 144 Q219 132 230 144" fill="none" stroke="#241013" strokeWidth="3.6" strokeLinecap="round" />
      ) : (
        <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 4.8, delay: blinkDelay, times: [0, 0.92, 0.95, 1], repeat: Infinity }}>
          {[185, 219].map((x) => (
            <g key={x}>
              <path d={`M${x - 10} 142 C ${x - 6} 132 ${x + 6} 132 ${x + 10} 141 C ${x + 5} 147 ${x - 5} 147 ${x - 10} 142 Z`} fill="#241013" />
              <circle cx={x + 2.6} cy="138.4" r="2.2" fill="#fff" />
              <circle cx={x - 3} cy="142.6" r="1" fill="#fff" />
              <path d={x < 200 ? `M${x - 9} 140 l -7 -4` : `M${x + 9} 139 l 7 -5`} stroke="#241013" strokeWidth="2.4" strokeLinecap="round" />
              <path d={`M${x - 8} 149 Q ${x} 152 ${x + 8} 148`} fill="none" stroke={t.shade} strokeWidth="1.6" strokeLinecap="round" />
            </g>
          ))}
        </motion.g>
      )}
      <path d="M204 148 C204 158 210 165 207 168 C204 171 200 170 197 168" fill="none" stroke={t.shade} strokeWidth="2.6" strokeLinecap="round" />
      <Mouth t={t} />
      {bindi && <circle cx="202" cy="114" r="3.4" fill="#8E0F26" />}
    </>
  );
}

/* ── hands & arms ── */
function Arm({ d, t, sleeve, sleeveColor, trim }: { d: string; t: Tone; sleeve: string; sleeveColor: string; trim?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="#2A0C10" strokeOpacity=".16" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" transform="translate(4 4)" />
      <path d={d} fill="none" stroke={t.skin} strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
      <path d={sleeve} fill="none" stroke={sleeveColor} strokeWidth="40" strokeLinecap="butt" strokeLinejoin="round" />
      {trim && <path d={sleeve} fill="none" stroke={trim} strokeWidth="40" strokeDasharray="0 999" />}
    </>
  );
}
/** Slim hand with separate fingers; `rotate` points the fingers. */
function Hand({ x, y, rotate, t, flip = false }: { x: number; y: number; rotate: number; t: Tone; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-14 10 C-17 -6 -12 -18 -2 -20 C10 -20 16 -10 14 8 C10 18 -8 20 -14 10 Z" fill={t.skin} />
      <g stroke={t.skin} strokeWidth="8.6" strokeLinecap="round" fill="none">
        <path d="M-7 -14 C-9 -28 -10 -34 -8 -41" />
        <path d="M1 -16 C1 -30 2 -38 5 -45" />
        <path d="M8 -13 C11 -25 14 -31 18 -36" />
        <path d="M12 2 C22 -4 26 -12 26 -19" />
      </g>
      <path d="M-3 -18 C-4 -26 -4 -32 -3 -38 M5 -17 C6 -24 9 -30 11 -34 M10 -8 C14 -8 18 -12 21 -15" stroke={t.shade} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  );
}
function Bangles({ x, y, rotate, colors }: { x: number; y: number; rotate: number; colors: string[] }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {colors.map((c, i) => <rect key={i} x="-18" y={i * 6 - (colors.length * 6) / 2} width="36" height="4.2" rx="2.1" fill={c} />)}
    </g>
  );
}

/** Ivory trim with tiny arches, used on sarees and sleeves. */
function Trim({ d, w = 15, base = PEARL, ink = '#C98A2E' }: { d: string; w?: number; base?: string; ink?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={base} strokeWidth={w} />
      <path d={d} fill="none" stroke={ink} strokeWidth={w * 0.42} strokeDasharray="2 5" />
      <path d={d} fill="none" stroke={ink} strokeWidth="1.4" strokeDasharray="10 3" transform="translate(0 -4)" />
    </>
  );
}

const BODY = 'M180 236 C162 250 124 252 106 278 C92 300 88 345 82 420 L68 520 L332 520 L318 420 C312 345 308 300 294 278 C278 252 248 250 231 235 C227 266 184 266 180 236 Z';

/* ════════ 1 · Saree, long waves, holding periwinkles ════════ */
function SareeLook() {
  const t = TONES.saree;
  return (
    <>
      <motion.g style={FROM_TOP} animate={{ rotate: [-0.8, 1, -0.8] }} transition={loop(6)}>
        <path d="M202 62 C146 62 130 112 138 156 C144 196 112 214 112 252 C112 286 136 290 128 322 C120 352 94 360 102 396 C130 390 156 372 164 346 C180 366 168 392 150 410 C196 410 214 360 206 320 L238 250 C240 292 270 300 268 338 C266 368 284 384 306 390 C316 356 288 340 292 308 C296 280 318 262 302 232 C286 204 262 190 268 146 C274 96 252 62 202 62 Z" fill={t.hair} />
        <path d="M150 170 C142 214 122 232 126 262 C130 292 148 296 138 334 M268 190 C282 220 298 232 294 262 C290 292 276 300 284 334 M168 240 C150 270 160 296 150 330" fill="none" stroke={t.shine} strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <path d={BODY} fill="#E8962E" />
      <path d="M106 278 C92 300 88 345 82 420 L68 520 L120 520 C112 440 112 360 126 290 Z" fill="#CE7B1C" />
      <Neck t={t} />
      <Face t={t} />
      {/* centre-parted front */}
      <path d="M202 66 C166 66 150 92 152 130 C153 150 150 164 144 176 C166 168 168 140 172 122 C188 114 198 98 202 82 C210 102 224 116 236 122 C240 144 240 166 262 182 C254 160 256 146 255 128 C254 90 236 66 202 66 Z" fill={t.hair} />
      <path d="M196 74 C180 84 168 102 164 128 M210 74 C228 86 242 104 245 132" fill="none" stroke={t.shine} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M202 66 V100" stroke={GOLD} strokeWidth="2.6" /><circle cx="202" cy="103" r="5" fill={GOLD} /><circle cx="202" cy="110" r="2.4" fill={PEARL} />
      <path d="M182 232 C190 254 214 254 224 232" fill="none" stroke={GOLD} strokeWidth="4" />
      <path d="M176 238 C186 286 218 286 232 238" fill="none" stroke={GOLD} strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" />
      <Chandbali x={157} y={157} />
      <Chandbali x={247} y={157} />
      <HairFlower x={256} y={104} r={24} color="#E45F9F" />
      <HairFlower x={270} y={134} r={13} color="#F6A5C8" delay={1.4} />
      {/* drape */}
      <path d="M68 520 C84 430 150 338 232 284 C254 270 280 258 297 270 C314 296 318 352 322 420 L332 520 Z" fill="#B3245F" />
      <path d="M96 520 C130 430 190 350 262 292 C220 366 180 440 164 520 Z M200 520 C220 430 252 352 292 290 C282 370 262 450 258 520 Z" fill="#8F1749" />
      <path d="M130 520 C158 436 204 372 250 322 C214 388 188 452 178 520 Z M270 520 C278 450 294 380 304 330 C308 392 306 460 308 520 Z" fill="#5C0B2D" />
      <Trim d="M68 518 C84 430 150 340 232 286 C252 273 276 262 297 268" w={19} />
      <Arm d="M296 292 C312 340 318 390 308 440" t={t} sleeve="M296 292 C305 316 310 334 312 354" sleeveColor="#E8962E" />
      <Trim d="M293 349 L332 345" w={11} />
      {/* raised arm + flowers */}
      <Arm d="M108 300 C94 360 92 420 112 438 C134 450 156 410 176 372" t={t} sleeve="M110 292 C102 320 98 340 97 362" sleeveColor="#E8962E" />
      <Trim d="M77 358 L117 366" w={11} />
      <motion.g style={FROM_TOP} animate={{ rotate: [-2.5, 2.5, -2.5] }} transition={loop(4.4)}>
        <path d="M180 372 C176 340 162 316 144 298 M178 346 C186 326 192 312 202 304" stroke="#2F5A41" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M172 340 C148 340 136 326 134 316 C152 314 168 324 172 340 Z" fill="#3F7050" />
        {[[142, 290, 20], [164, 280, 15], [122, 304, 12], [204, 300, 14]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy={-r * 0.56} rx={r * 0.44} ry={r * 0.56} fill={i % 2 ? '#E67BB4' : '#D24C97'} transform={`rotate(${a + i * 20})`} />)}
            <circle r={r * 0.22} fill="#7E0F3C" /><circle r={r * 0.09} fill={GOLD} />
          </g>
        ))}
        <Hand x={178} y={372} rotate={-52} t={t} />
      </motion.g>
      <Bangles x={158} y={400} rotate={38} colors={[GOLD, '#B3245F', GOLD, '#2F5A41', GOLD]} />
    </>
  );
}

/* ════════ 2 · Kurta, side braid, tote on shoulder ════════ */
function KurtaLook() {
  const t = TONES.kurta;
  return (
    <>
      <path d="M202 62 C152 62 138 104 142 146 C146 186 150 206 168 220 L236 220 C256 204 262 180 264 146 C268 100 250 62 202 62 Z" fill={t.hair} />
      <path d={BODY} fill="#2F5A45" />
      <path d="M294 278 C308 300 312 345 318 420 L332 520 L282 520 C292 440 290 360 276 292 Z" fill="#24463A" />
      <Neck t={t} />
      {/* neckline + embroidery */}
      <path d="M182 244 L205 312 L229 242 C218 260 192 262 182 244 Z" fill={t.skin} />
      <path d="M180 240 L205 316 L231 238" fill="none" stroke={PEARL} strokeWidth="9" strokeLinejoin="round" />
      <path d="M170 244 L205 338 L241 242" fill="none" stroke={GOLD} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M205 320 V420" stroke={PEARL} strokeWidth="5" />
      {[336, 360, 384, 408].map((y) => <circle key={y} cx="205" cy={y} r="3.6" fill={GOLD} />)}
      {/* block print */}
      {[[130, 330], [160, 400], [122, 466], [188, 470], [262, 330], [240, 402], [276, 464], [226, 500], [150, 508]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          {[0, 90, 180, 270].map((a) => <path key={a} d="M0 -3 C 5 -9 5 -14 0 -17 C -5 -14 -5 -9 0 -3Z" fill="#E9DFC4" transform={`rotate(${a})`} />)}
          <circle r="2.6" fill="#E67BB4" />
        </g>
      ))}
      <path d="M118 360 C134 420 130 470 122 520 L140 520 C150 462 142 406 118 360 Z M292 366 C278 420 280 470 290 520 L272 520 C262 462 270 406 292 366 Z" fill="#17342A" />
      <Face t={t} blinkDelay={1.2} />
      <path d="M204 64 C170 62 150 88 152 126 C153 146 150 160 146 168 C164 160 170 138 172 122 C196 122 222 108 232 90 C234 108 240 118 246 124 C246 146 246 160 256 170 C258 152 256 138 256 122 C254 86 236 66 204 64 Z" fill={t.hair} />
      <path d="M176 104 C198 106 220 96 230 80 M170 90 C186 88 204 78 212 68" fill="none" stroke={t.shine} strokeWidth="2.4" strokeLinecap="round" />
      {/* braid over the shoulder */}
      <motion.g style={FROM_TOP} animate={{ rotate: [-1.4, 1.8, -1.4] }} transition={loop(5)}>
        <path d="M168 168 C150 190 140 214 142 240" stroke={t.hair} strokeWidth="30" strokeLinecap="round" fill="none" />
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 238 + i * 21, x = 143 + Math.sin(i * 0.5) * 8;
          return (
            <g key={i}>
              <ellipse cx={x - 7} cy={y} rx={14 - i * 0.7} ry={16 - i * 0.6} fill={t.hair} transform={`rotate(-32 ${x - 7} ${y})`} />
              <ellipse cx={x + 7} cy={y + 10} rx={14 - i * 0.7} ry={16 - i * 0.6} fill={t.hair} transform={`rotate(32 ${x + 7} ${y + 10})`} />
              <path d={`M${x - 12} ${y - 6} q 10 4 12 16`} stroke={t.shine} strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        <path d="M136 424 C132 442 134 456 126 468 M146 424 C148 444 144 458 152 470" stroke={t.hair} strokeWidth="9" strokeLinecap="round" fill="none" />
        <rect x="130" y="416" width="22" height="11" rx="4" fill="#E67BB4" />
        {[[160, 190], [150, 208], [145, 226]].map(([x, y]) => <g key={y}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 6} rx="4" ry="6" fill={PEARL} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="2.6" fill={GOLD} /></g>)}
      </motion.g>
      <Hoop x={158} y={156} />
      <Hoop x={246} y={156} />
      <HairFlower x={150} y={96} r={21} color="#FFF3E2" delay={0.6} />
      <Arm d="M110 298 C98 350 92 400 98 460" t={t} sleeve="M112 292 C100 335 95 368 95 404" sleeveColor="#2F5A45" />
      <Trim d="M74 402 L116 405" w={12} ink="#2F5A45" />
      <Bangles x={96} y={444} rotate={-5} colors={[GOLD, GOLD]} />
      {/* tote */}
      <path d="M262 262 C276 300 282 340 284 396 M292 270 C304 310 312 350 316 396" stroke="#8A4A22" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M252 390 L350 390 L342 508 C318 516 286 516 262 508 Z" fill="#D9A43A" />
      <path d="M318 390 L350 390 L342 508 C334 511 328 512 320 513 Z" fill="#BC8826" />
      <g transform="translate(298 450)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-13" rx="9" ry="13" fill="#C2418C" transform={`rotate(${a})`} />)}<circle r="5" fill={PEARL} /></g>
      <Arm d="M294 296 C316 340 328 380 316 396 C300 410 282 372 266 344" t={t} sleeve="M292 290 C308 322 318 344 322 366" sleeveColor="#2F5A45" />
      <Trim d="M302 368 L342 358" w={11} ink="#2F5A45" />
      <Hand x={266} y={338} rotate={-38} t={t} flip />
      <Bangles x={284} y={368} rotate={-36} colors={[GOLD, '#E67BB4', GOLD]} />
    </>
  );
}

/* ════════ 3 · Lehenga, jasmine bun, brass lamp ════════ */
function LehengaLook() {
  const t = TONES.lehenga;
  return (
    <>
      <circle cx="252" cy="190" r="42" fill={t.hair} />
      <path d="M230 168 C256 158 282 176 286 200 M232 188 C254 184 270 198 270 224" stroke={t.shine} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {Array.from({ length: 15 }).map((_, i) => {
        const a = ((-92 + i * 13) * Math.PI) / 180;
        return <motion.circle key={i} cx={252 + Math.cos(a) * 45} cy={190 + Math.sin(a) * 45} r="6.6" fill={PEARL} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + i * 0.05 }} />;
      })}
      {/* sheer veil behind */}
      <motion.path d="M170 76 C112 120 88 230 82 340 C76 420 50 470 30 500 C80 514 130 480 138 420 C146 330 140 200 176 116 Z" fill="#E4506B" opacity=".5"
        style={FROM_TOP} animate={{ rotate: [-1.5, 2, -1.5] }} transition={loop(5.4)} />
      {/* midriff, skirt, choli */}
      <path d="M124 372 L282 372 L290 452 L114 452 Z" fill={t.skin} />
      <path d="M114 438 C160 456 244 456 290 438 C312 470 328 496 340 520 L62 520 C76 496 92 470 114 438 Z" fill="#D9364A" />
      <path d="M150 452 L118 520 L146 520 L172 454 Z M232 454 L258 520 L286 520 L254 452 Z" fill="#B22238" />
      <path d="M193 456 L186 520 L220 520 L212 456 Z" fill="#8E1530" />
      <path d="M114 440 C160 458 244 458 290 440" stroke={GOLD} strokeWidth="13" fill="none" />
      <path d="M116 448 C160 466 244 466 288 448" stroke={PEARL} strokeWidth="5" fill="none" strokeDasharray="1 11" strokeLinecap="round" />
      <path d="M180 236 C162 250 124 252 106 278 C96 298 92 330 90 366 L128 372 L124 396 C170 414 240 414 282 396 L278 372 L316 366 C312 330 306 298 294 278 C278 252 248 250 231 235 C227 282 184 282 180 236 Z" fill="#D9364A" />
      <path d="M130 316 C144 346 144 372 132 392 C146 396 156 398 166 400 C166 368 154 336 130 316 Z M276 316 C262 346 262 372 274 392 C262 396 252 398 242 400 C240 368 252 336 276 316 Z" fill="#B22238" />
      <path d="M124 390 C170 410 240 410 282 390" stroke={GOLD} strokeWidth="11" fill="none" />
      <path d="M181 244 C184 284 227 284 231 243" stroke={GOLD} strokeWidth="8" fill="none" />
      {[[152, 336], [188, 356], [226, 356], [260, 334], [206, 332]].map(([x, y]) => <g key={`${x}`}><path d={`M${x} ${y - 9} L${x + 9} ${y} L${x} ${y + 9} L${x - 9} ${y} Z`} fill={GOLD} /><circle cx={x} cy={y} r="3.6" fill={PEARL} /></g>)}
      <Neck t={t} />
      <Face t={t} blinkDelay={2.1} />
      <path d="M202 66 C166 66 150 94 152 130 C153 148 156 156 160 164 C164 142 166 130 174 120 C188 112 198 98 202 84 C208 100 220 112 234 120 C242 132 242 146 245 164 C250 152 255 144 254 126 C254 90 238 66 202 66 Z" fill={t.hair} />
      <path d="M194 76 C178 86 166 104 163 126 M212 76 C228 88 242 104 244 128" fill="none" stroke={t.shine} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M202 66 C174 72 160 98 154 122 M202 66 C230 72 244 98 251 122" fill="none" stroke={GOLD} strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
      <path d="M202 66 V98" stroke={GOLD} strokeWidth="2.6" /><circle cx="202" cy="103" r="7" fill={GOLD} /><circle cx="202" cy="103" r="2.8" fill="#8E0F26" />
      <circle cx="193" cy="168" r="5" fill="none" stroke={GOLD} strokeWidth="1.8" />
      <path d="M182 230 C190 248 214 248 224 230" fill="none" stroke={GOLD} strokeWidth="7" />
      <path d="M170 240 C180 312 226 312 238 240" fill="none" stroke={GOLD} strokeWidth="3.4" />
      <circle cx="205" cy="297" r="10" fill={GOLD} /><circle cx="205" cy="297" r="4" fill="#2F5A41" />
      <Jhumka x={158} y={158} />
      <Jhumka x={246} y={158} />
      <HairFlower x={256} y={106} r={22} color="#F5A02E" delay={1} />
      {/* both arms offering a lamp */}
      <Arm d="M108 298 C92 350 88 396 108 410 C128 422 152 418 174 410" t={t} sleeve="M110 290 C102 314 99 328 97 344" sleeveColor="#D9364A" />
      <Arm d="M296 298 C312 350 318 396 298 410 C278 422 254 418 232 410" t={t} sleeve="M294 290 C302 314 306 328 308 344" sleeveColor="#D9364A" />
      <Trim d="M77 342 L117 347" w={11} base={GOLD} ink="#8E1530" />
      <Trim d="M287 347 L327 342" w={11} base={GOLD} ink="#8E1530" />
      <Hand x={180} y={410} rotate={80} t={t} />
      <Hand x={226} y={410} rotate={-80} t={t} flip />
      <path d="M158 392 C170 424 236 424 248 392 Z" fill={GOLD} />
      <path d="M158 392 H248" stroke="#B9791F" strokeWidth="5" strokeLinecap="round" />
      <motion.g style={FROM_BASE} animate={{ scaleY: [1, 1.22, 0.92, 1.12, 1], scaleX: [1, 0.88, 1.08, 0.93, 1] }} transition={{ duration: 1.3, repeat: Infinity }}>
        <path d="M203 388 C188 374 196 358 203 344 C210 358 218 374 203 388 Z" fill="#F5911E" />
        <ellipse cx="203" cy="376" rx="4.6" ry="9" fill="#FFE9A0" />
      </motion.g>
      <motion.circle cx="203" cy="372" r="40" fill="#FFD36B" animate={{ opacity: [0.12, 0.28, 0.12] }} transition={loop(2.2)} />
      <Bangles x={140} y={418} rotate={80} colors={[GOLD, '#2F5A41', GOLD, '#2F5A41', GOLD]} />
      <Bangles x={266} y={418} rotate={-80} colors={[GOLD, '#2F5A41', GOLD, '#2F5A41', GOLD]} />
    </>
  );
}

/* ════════ 4 · Anarkali, loose curls, touching her earring ════════ */
function AnarkaliLook() {
  const t = TONES.anarkali;
  const curls: [number, number, number][] = [[166, 92, 32], [204, 80, 34], [240, 94, 31], [150, 128, 28], [258, 130, 30], [142, 168, 30], [266, 174, 32], [130, 206, 27], [276, 216, 28], [150, 232, 26], [256, 246, 26], [124, 244, 20], [284, 254, 19]];
  return (
    <>
      <motion.g style={FROM_TOP} animate={{ rotate: [-0.8, 0.9, -0.8] }} transition={loop(5.5)}>
        {curls.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={t.hair} />)}
        <rect x="150" y="100" width="108" height="140" fill={t.hair} />
        {curls.slice(3).map(([x, y, r], i) => <path key={i} d={`M${x - r * 0.5} ${y} a ${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.62} ${r * 0.4}`} fill="none" stroke={t.shine} strokeWidth="3" strokeLinecap="round" />)}
      </motion.g>
      <path d="M180 236 C162 250 124 252 106 278 C94 300 96 330 120 372 L282 372 C306 330 308 300 294 278 C278 252 248 250 231 235 C227 262 184 262 180 236 Z" fill="#6C4A9E" />
      <path d="M120 368 C100 420 72 478 48 520 L354 520 C330 478 302 420 282 368 Z" fill="#6C4A9E" />
      <path d="M146 376 L88 520 L116 520 L164 378 Z M236 378 L286 520 L316 520 L258 376 Z M188 378 L166 520 L192 520 L200 378 Z" fill="#553685" />
      <path d="M128 374 L62 520 L76 520 L140 374 Z M214 378 L236 520 L250 520 L222 378 Z" fill="#3C2166" />
      <path d="M118 366 C160 382 244 382 284 366" stroke={GOLD} strokeWidth="17" fill="none" />
      <path d="M118 366 C160 382 244 382 284 366" stroke="#6C4A9E" strokeWidth="5" fill="none" strokeDasharray="3 9" />
      {[[150, 430], [200, 458], [262, 436], [112, 492], [300, 494], [230, 500], [160, 494]].map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="4" fill={GOLD} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={x} cy={y - 9} r="2" fill={PEARL} transform={`rotate(${a} ${x} ${y})`} />)}</g>)}
      <Neck t={t} />
      <path d="M181 238 C186 274 224 274 231 237" fill="none" stroke={GOLD} strokeWidth="9" />
      <Face t={t} blinkDelay={0.6} />
      <path d="M200 68 C168 70 152 94 152 130 C166 130 172 112 174 104 C190 116 224 118 252 132 C256 96 236 66 200 68 Z" fill={t.hair} />
      {[[172, 90, 18], [196, 80, 19], [224, 86, 18], [244, 104, 15], [158, 110, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={t.hair} />)}
      <path d="M170 90 a10 10 0 1 1 14 8 M210 80 a10 10 0 1 1 13 9 M238 102 a8 8 0 1 1 10 7" fill="none" stroke={t.shine} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M180 232 C192 260 214 260 226 232" fill="none" stroke={PEARL} strokeWidth="6" strokeDasharray="0.1 8" strokeLinecap="round" />
      <Chandbali x={157} y={157} />
      <Chandbali x={247} y={157} />
      <HairFlower x={148} y={104} r={24} color="#F6A5C8" delay={0.3} />
      {/* dupatta over one shoulder */}
      <motion.g style={FROM_TOP} animate={{ rotate: [-0.8, 1.6, -0.8] }} transition={loop(4.8)}>
        <path d="M176 242 C140 252 110 264 100 290 C86 360 82 430 66 520 L134 520 C140 430 140 340 190 252 Z" fill="#E86FA8" />
        <path d="M150 272 C120 350 120 440 112 520 L126 520 C134 430 128 350 150 272 Z" fill="#C8488A" />
        <Trim d="M176 242 C140 252 110 264 100 290 C86 360 82 430 66 520" w={11} />
      </motion.g>
      <Arm d="M108 298 C96 350 94 402 106 458" t={t} sleeve="M110 292 C100 335 96 366 96 396" sleeveColor="#6C4A9E" />
      <Trim d="M76 394 L117 397" w={11} base={GOLD} ink="#3C2166" />
      <Hand x={110} y={470} rotate={170} t={t} />
      <Bangles x={105} y={446} rotate={-10} colors={[GOLD, '#E86FA8', GOLD]} />
      {/* raised hand */}
      <Arm d="M294 300 C322 336 338 372 318 378 C296 380 284 300 272 240" t={t} sleeve="M292 292 C310 316 322 336 328 354" sleeveColor="#6C4A9E" />
      <Hand x={270} y={228} rotate={-16} t={t} flip />
      <Bangles x={277} y={262} rotate={-12} colors={[GOLD, '#E86FA8', GOLD, '#6C4A9E', GOLD]} />
    </>
  );
}

export const LOOKS: Record<Look, { C: () => React.ReactElement; label: string }> = {
  saree: { C: SareeLook, label: 'Illustration of a woman in a pink silk saree holding periwinkle flowers' },
  kurta: { C: KurtaLook, label: 'Illustration of a woman in a green block-print kurta with a side braid and tote bag' },
  lehenga: { C: LehengaLook, label: 'Illustration of a woman in a red lehenga with jasmine in her hair, holding a lamp' },
  anarkali: { C: AnarkaliLook, label: 'Illustration of a woman in a violet anarkali and pink dupatta' },
};

/** One illustrated look on its coloured backdrop. */
export function Figure({ look, className = '' }: { look: Look; className?: string }) {
  const u = useId().replace(/:/g, '');
  const [bg, disc] = BACK[look];
  const { C, label } = LOOKS[look];
  return (
    <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label={label}>
      <defs><clipPath id={u}><rect width="400" height="520" /></clipPath></defs>
      <g clipPath={`url(#${u})`}>
        <rect width="400" height="520" fill={bg} />
        <motion.circle cx="202" cy="214" r="162" fill={disc} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1.2, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }} />
        <g transform="translate(202 214)"><motion.circle r="180" fill="none" stroke={disc} strokeWidth="2" strokeDasharray="3 12" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} /></g>
        <Sprigs color={look === 'anarkali' ? '#A86FBF' : look === 'kurta' ? '#7C9C70' : '#E0719E'} />
        <motion.g initial={{ y: 46, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}>
          <motion.g animate={{ y: [0, -3, 0] }} transition={loop(5.5)}><C /></motion.g>
        </motion.g>
      </g>
    </svg>
  );
}
