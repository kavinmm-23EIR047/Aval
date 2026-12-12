// Illustrator-style 2D garment art (ink outlines, fold shading, temple-arch frame,
// kolam dots and botanical periwinkles). Used for seed products/categories —
// admins replace them with real photos from the admin panel.

const W = 600, H = 750;
const INK = '#3A2B2E';

let uid = 0;
const id = (p) => `${p}${++uid}`;

export function periwinkle(x, y, r, { petal = '#D46BAE', eye = '#B3263A', rot = 0, opacity = 1 } = {}) {
  const gid = id('pg');
  let petals = '';
  for (let i = 0; i < 5; i++) {
    petals += `<g transform="rotate(${i * 72 + rot})">
      <path d="M0 0 C ${-r * 0.55} ${-r * 0.25} ${-r * 0.7} ${-r * 0.95} 0 ${-r} C ${r * 0.7} ${-r * 0.95} ${r * 0.55} ${-r * 0.25} 0 0Z" fill="url(#${gid})" stroke="${INK}" stroke-width="${Math.max(1, r * 0.04)}" stroke-opacity=".55"/>
      <path d="M0 ${-r * 0.2} Q ${r * 0.05} ${-r * 0.55} 0 ${-r * 0.85}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="${Math.max(0.8, r * 0.03)}"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y})" opacity="${opacity}">
    <defs><radialGradient id="${gid}" cx="0" cy="0" r="${r}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${eye}"/><stop offset=".22" stop-color="${petal}"/><stop offset="1" stop-color="${petal}"/></radialGradient></defs>
    ${petals}<circle r="${r * 0.1}" fill="#F2D08A" stroke="${INK}" stroke-width="1"/></g>`;
}

export function leaf(x, y, s, rot, color = '#5E7F55') {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M0 0 C 14 -22 42 -26 64 -8 C 42 6 16 8 0 0 Z" fill="${color}" stroke="${INK}" stroke-width="1.2" stroke-opacity=".6"/>
    <path d="M2 -1 Q 30 -10 60 -8" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/></g>`;
}

function motifPattern(pid, color, kind) {
  if (kind === 'dots') return `<pattern id="${pid}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.4" fill="${color}"/><circle cx="19" cy="19" r="2.4" fill="${color}"/></pattern>`;
  if (kind === 'stripes') return `<pattern id="${pid}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="5" height="22" fill="${color}"/></pattern>`;
  if (kind === 'checks') return `<pattern id="${pid}" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="3" fill="${color}"/><rect width="3" height="34" fill="${color}"/></pattern>`;
  if (kind === 'leaves') return `<pattern id="${pid}" width="60" height="60" patternUnits="userSpaceOnUse"><path transform="translate(8 22) rotate(-30) scale(.4)" d="M0 0 C 14 -22 42 -26 64 -8 C 42 6 16 8 0 0 Z" fill="${color}"/><path transform="translate(36 50) rotate(150) scale(.4)" d="M0 0 C 14 -22 42 -26 64 -8 C 42 6 16 8 0 0 Z" fill="${color}"/></pattern>`;
  // buttas — tiny five-petal flowers
  const b = (cx, cy) => [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${cx}" cy="${cy - 4}" rx="2.6" ry="4" transform="rotate(${i * 72} ${cx} ${cy})" fill="${color}"/>`).join('');
  return `<pattern id="${pid}" width="48" height="48" patternUnits="userSpaceOnUse">${b(12, 12)}${b(36, 36)}</pattern>`;
}

// temple arch (gopuram-inspired) frame + kolam dot grid
function backdrop(bg) {
  const dots = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) dots.push(`<circle cx="${470 + c * 18}" cy="${70 + r * 18}" r="2.6" fill="#B98A3A" opacity=".55"/>`);
  return `<rect width="${W}" height="${H}" fill="${bg}"/>
  <path d="M120 720 L120 300 Q120 150 300 96 Q480 150 480 300 L480 720" fill="#fff" fill-opacity=".45" stroke="#B98A3A" stroke-width="2.5" stroke-dasharray="1 0"/>
  <path d="M136 720 L136 304 Q136 168 300 114 Q464 168 464 304 L464 720" fill="none" stroke="#B98A3A" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 6"/>
  <path d="M290 92 L300 74 L310 92 Z" fill="#E6B656" stroke="${INK}" stroke-width="1.2"/>
  ${dots.join('')}
  <path d="M470 70 q9 -14 18 0 q9 14 18 0 q9 -14 18 0 q9 14 18 0" fill="none" stroke="#B98A3A" stroke-opacity=".5" stroke-width="1.4"/>`;
}

const hanger = `<g stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M300 118 q0 -24 17 -24 q15 0 15 14 q0 10 -12 15 L300 136"/>
  <path d="M300 136 L176 178 Q166 186 180 188 L420 188 Q434 186 424 178 Z" fill="#E6B656"/></g>`;

const shapes = {
  kurta: {
    body: 'M252 170 Q300 214 348 170 L418 192 L496 330 L452 354 L408 270 L416 640 L184 640 L192 270 L148 354 L104 330 L182 192 Z',
    folds: 'M230 300 Q236 470 222 630 M372 300 Q362 470 380 630 M300 330 Q306 480 298 630',
    extra: (a) => `<path d="M300 204 L300 320" stroke="${a}" stroke-width="4" stroke-dasharray="1 12" stroke-linecap="round"/>
      <rect x="184" y="606" width="232" height="20" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <path d="M252 170 Q300 214 348 170" fill="none" stroke="${a}" stroke-width="7"/>
      <path d="M150 350 L196 326 M450 350 L404 326" stroke="${a}" stroke-width="7"/>`,
    hanger: true,
  },
  anarkali: {
    body: 'M256 170 Q300 206 344 170 L404 190 L470 350 L436 366 L388 276 L384 338 Q450 490 506 652 Q300 696 94 652 Q150 490 216 338 L212 276 L164 366 L130 350 L196 190 Z',
    folds: 'M240 350 Q200 500 150 655 M270 350 Q250 520 230 670 M300 350 Q300 520 300 675 M330 350 Q350 520 370 670 M360 350 Q400 500 450 655',
    extra: (a) => `<path d="M216 338 Q300 356 384 338" fill="none" stroke="${a}" stroke-width="9"/>
      <path d="M100 638 Q300 682 500 638" fill="none" stroke="${a}" stroke-width="15"/>
      <path d="M256 170 Q300 206 344 170" fill="none" stroke="${a}" stroke-width="7"/>`,
    hanger: true,
  },
  lehenga: {
    body: 'M222 170 Q300 210 378 170 L412 188 L404 282 Q300 300 196 282 L188 188 Z M206 318 L394 318 Q470 490 520 668 Q300 708 80 668 Q130 490 206 318 Z',
    folds: 'M250 330 Q200 500 140 670 M285 330 Q265 520 245 690 M315 330 Q335 520 355 690 M350 330 Q400 500 460 670',
    extra: (a) => `<rect x="206" y="314" width="188" height="18" rx="6" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <path d="M86 654 Q300 694 514 654" fill="none" stroke="${a}" stroke-width="20"/>
      <path d="M222 170 Q300 210 378 170" fill="none" stroke="${a}" stroke-width="7"/>`,
    hanger: false,
  },
  saree: {
    body: 'M236 180 Q300 210 364 180 L392 196 L386 290 Q300 308 214 290 L208 196 Z M214 318 L386 318 L432 668 L168 668 Z',
    folds: 'M236 340 L214 668 M254 340 L236 668 M272 340 L258 668 M290 340 L280 668',
    extra: (a, base, alt) => `
      <path d="M380 188 Q460 280 432 440 L470 658 L398 668 L372 450 Q360 310 300 290 Z" fill="${alt}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M384 196 Q458 286 436 440 L474 656" fill="none" stroke="${a}" stroke-width="12"/>
      <rect x="168" y="642" width="264" height="24" fill="${a}" stroke="${INK}" stroke-width="2"/>`,
    hanger: false,
  },
  dress: {
    body: 'M246 170 Q300 230 354 170 L394 180 L410 320 Q404 350 384 360 Q470 520 492 660 Q300 700 108 660 Q130 520 216 360 Q196 350 190 320 L206 180 Z',
    folds: 'M240 380 Q200 520 170 660 M300 380 Q300 540 300 680 M360 380 Q400 520 430 660',
    extra: (a) => `<path d="M206 350 Q300 370 394 350" fill="none" stroke="${a}" stroke-width="11"/>
      <path d="M380 360 q40 30 22 80" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/>
      <path d="M246 170 Q300 230 354 170" fill="none" stroke="${a}" stroke-width="6"/>`,
    hanger: true,
  },
  coord: {
    body: 'M246 170 Q300 210 354 170 L420 190 L476 290 L436 310 L404 254 L408 392 L192 392 L196 254 L164 310 L124 290 L180 190 Z M200 412 L400 412 L424 680 L330 680 L300 490 L270 680 L176 680 Z',
    folds: 'M240 280 Q236 340 240 386 M360 280 Q364 340 360 386 M230 430 Q220 560 214 676 M370 430 Q380 560 386 676',
    extra: (a) => `<rect x="192" y="372" width="216" height="15" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <rect x="200" y="412" width="200" height="17" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <path d="M246 170 Q300 210 354 170" fill="none" stroke="${a}" stroke-width="6"/>`,
    hanger: true,
  },
  dupatta: {
    body: 'M150 190 L450 190 Q470 350 420 490 Q392 580 430 670 L330 670 Q300 540 330 420 Q350 310 300 230 Q250 310 270 420 Q300 540 270 670 L170 670 Q208 580 180 490 Q130 350 150 190 Z',
    folds: 'M190 240 Q170 400 210 560 M410 240 Q430 400 390 560',
    extra: (a) => `<rect x="138" y="180" width="324" height="18" rx="9" fill="#B98A3A" stroke="${INK}" stroke-width="2.5"/>
      <path d="M170 670 L270 670 M330 670 L430 670" stroke="${a}" stroke-width="16"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${176 + (i < 4 ? i * 30 : 70 + i * 30)} 680 l0 24" stroke="${a}" stroke-width="4" stroke-linecap="round"/><circle cx="${176 + (i < 4 ? i * 30 : 70 + i * 30)}" cy="708" r="4" fill="${a}" stroke="${INK}" stroke-width="1"/>`).join('')}`,
    hanger: false,
  },
  salwar: {
    body: 'M248 170 Q300 210 352 170 L414 190 L480 312 L442 332 L404 260 L410 470 L190 470 L196 260 L158 332 L120 312 L186 190 Z M210 486 L390 486 L414 676 L326 676 L300 540 L274 676 L186 676 Z',
    folds: 'M242 290 Q246 380 236 462 M358 290 Q354 380 364 462 M238 504 Q228 590 222 670 M362 504 Q372 590 378 670',
    extra: (a, base, alt) => `<path d="M196 184 Q248 270 234 490 L166 490 Q158 320 186 190 Z" fill="${alt}" stroke="${INK}" stroke-width="2.5"/>
      <rect x="190" y="446" width="220" height="16" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <path d="M248 170 Q300 210 352 170" fill="none" stroke="${a}" stroke-width="6"/>`,
    hanger: true,
  },
  fabric: {
    body: 'M140 250 L460 250 Q482 250 482 284 L482 344 Q482 368 460 368 L140 368 Q118 368 118 344 L118 284 Q118 250 140 250 Z M140 378 L460 378 Q482 378 482 412 L482 472 Q482 496 460 496 L140 496 Q118 496 118 472 L118 412 Q118 378 140 378 Z M140 506 L460 506 Q482 506 482 540 L482 600 Q482 624 460 624 L140 624 Q118 624 118 600 L118 540 Q118 506 140 506 Z',
    folds: 'M154 276 L446 276 M154 404 L446 404 M154 532 L446 532',
    extra: (a) => `<rect x="378" y="250" width="38" height="118" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <rect x="378" y="378" width="38" height="118" fill="${a}" stroke="${INK}" stroke-width="2"/>
      <rect x="378" y="506" width="38" height="118" fill="${a}" stroke="${INK}" stroke-width="2"/>`,
    hanger: false,
  },
  nightwear: {
    body: 'M252 174 L300 218 L348 174 L416 196 L468 292 L430 314 L402 262 L406 404 L194 404 L198 262 L170 314 L132 292 L184 196 Z M202 422 L398 422 L416 680 L324 680 L300 508 L276 680 L184 680 Z',
    folds: 'M242 290 Q240 350 242 396 M358 290 Q360 350 358 396 M232 450 Q224 560 218 672 M368 450 Q376 560 382 672',
    extra: (a) => `<path d="M252 174 L276 226 L300 218 L324 226 L348 174" fill="none" stroke="${a}" stroke-width="5"/>
      <path d="M300 218 L300 400" stroke="${a}" stroke-width="4" stroke-dasharray="1 18" stroke-linecap="round"/>
      <rect x="326" y="266" width="44" height="48" rx="4" fill="none" stroke="${a}" stroke-width="4"/>
      <rect x="202" y="422" width="196" height="14" fill="${a}" stroke="${INK}" stroke-width="2"/>`,
    hanger: true,
  },
};

export function garmentSVG({ type = 'kurta', base = '#D46BAE', accent = '#E6B656', motif = 'butta', motifColor = '#FFFFFF', bg = '#F6EBDD', alt }) {
  const s = shapes[type] || shapes.kurta;
  const pid = id('m'), cid = id('c');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<defs>${motifPattern(pid, motifColor, motif)}<clipPath id="${cid}"><path d="${s.body}"/></clipPath></defs>
${backdrop(bg)}
${leaf(70, 700, 1.7, -40)}${leaf(96, 650, 1.1, -70, '#7E9E6E')}${leaf(530, 712, 1.5, 210)}
${periwinkle(92, 150, 34, { rot: 8 })}${periwinkle(520, 640, 26, { petal: '#E58FB8', rot: 30, opacity: 0.95 })}
<ellipse cx="300" cy="712" rx="180" ry="12" fill="${INK}" opacity=".08"/>
${s.hanger ? hanger : ''}
<path d="${s.body}" fill="${base}"/>
<g clip-path="url(#${cid})">
  <rect width="${W}" height="${H}" fill="url(#${pid})" opacity=".38"/>
  <rect x="300" width="300" height="${H}" fill="${INK}" opacity=".07"/>
  <path d="${s.folds}" fill="none" stroke="${INK}" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/>
</g>
${s.extra(accent, base, alt || base)}
<path d="${s.body}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
</svg>`;
}

export function swatchSVG({ base = '#D46BAE', accent = '#E6B656', motif = 'butta', motifColor = '#FFFFFF', bg = '#F6EBDD' }) {
  const pid = id('m'), cid = id('c');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<defs>${motifPattern(pid, motifColor, motif)}<clipPath id="${cid}"><circle cx="300" cy="370" r="220"/></clipPath></defs>
${backdrop(bg)}
<g clip-path="url(#${cid})"><rect width="${W}" height="${H}" fill="${base}"/>
<g transform="translate(300 370) scale(2.2) translate(-300 -370)"><rect width="${W}" height="${H}" fill="url(#${pid})" opacity=".5"/></g>
<rect x="0" y="530" width="${W}" height="70" fill="${accent}"/>
<rect x="0" y="542" width="${W}" height="4" fill="#fff" opacity=".6"/><rect x="0" y="584" width="${W}" height="4" fill="#fff" opacity=".6"/></g>
<circle cx="300" cy="370" r="220" fill="none" stroke="${INK}" stroke-width="3.5"/>
<circle cx="300" cy="370" r="232" fill="none" stroke="#B98A3A" stroke-width="1.5" stroke-dasharray="3 7"/>
${periwinkle(478, 176, 38)}${leaf(100, 610, 1.5, -20)}
<text x="300" y="680" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="30" fill="#6E5A3C">fabric detail</text>
</svg>`;
}
