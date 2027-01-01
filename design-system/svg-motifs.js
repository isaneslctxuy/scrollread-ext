/**
 * Guofeng Five-Color v2.5 — Restrained Eastern SVG Motif & Utensil Generators
 * Low-opacity (5%-12%) architectural accents: distant ink ridges, Song fishtail, dual seals.
 */

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Low-opacity layered Song landscape ridge (for corner or footer ambient backdrop, never over body text).
 */
export function distantMountainsSvg({ width = 1200, height = 180, color = '#2B463C', opacity = 0.08 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0,${height} L0,${height * 0.62} Q${width * 0.16},${height * 0.24} ${width * 0.34},${height * 0.56} T${width * 0.72},${height * 0.44} T${width},${height * 0.58} L${width},${height} Z" fill="${esc(color)}" fill-opacity="${opacity}"/>
  <path d="M0,${height} L0,${height * 0.78} Q${width * 0.22},${height * 0.52} ${width * 0.48},${height * 0.72} T${width * 0.85},${height * 0.64} T${width},${height * 0.76} L${width},${height} Z" fill="${esc(color)}" fill-opacity="${(opacity * 0.7).toFixed(3)}"/>
</svg>`;
}

/**
 * Song woodblock Banxin fishtail icon (版心鱼尾).
 */
export function fishtailSvg(color = 'currentColor') {
  return `<svg class="gf-banxin-fishtail" viewBox="0 0 16 10" fill="none" aria-hidden="true">
  <path d="M1 1 H15 L8 9 Z" fill="${esc(color)}" fill-opacity="0.82"/>
</svg>`;
}

/**
 * Hand-carved Vermilion Chop Seal SVG with subtle organic flying-white edge roughness.
 * @param {{ text: string, style?: 'baiwen'|'zhuwen', size?: number }} opts
 */
export function chopSealSvg({ text = '墨韵', style = 'baiwen', size = 40 } = {}) {
  const chars = Array.from(String(text || '墨韵').slice(0, 4));
  const isFour = chars.length > 2;
  const sealColor = '#823B2A';
  const paper = '#FBF9F4';
  const fill = style === 'baiwen' ? sealColor : 'none';
  const ink = style === 'baiwen' ? paper : sealColor;

  let textSvg = '';
  if (isFour) {
    // Traditional 2x2 seal reading order: right column top-to-bottom, then left column
    const grid = [
      [chars[0] || '', 28, 17],
      [chars[1] || '', 28, 33],
      [chars[2] || '', 12, 17],
      [chars[3] || '', 12, 33],
    ];
    textSvg = grid
      .map(([c, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${ink}" font-family="Noto Serif SC,Songti SC,SimSun,serif" font-size="13" font-weight="700">${esc(c)}</text>`)
      .join('');
  } else {
    const label = chars.join('');
    textSvg = `<text x="20" y="25" text-anchor="middle" fill="${ink}" font-family="Noto Serif SC,Songti SC,SimSun,serif" font-size="${chars.length === 1 ? 18 : 14}" font-weight="700" letter-spacing="1">${esc(label)}</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 40 40" role="img" aria-label="${esc(text)}">
  <rect x="2" y="2" width="36" height="36" rx="2.5" fill="${fill}" stroke="${sealColor}" stroke-width="1.8"/>
  <rect x="4.5" y="4.5" width="31" height="31" rx="1.5" fill="none" stroke="${style === 'baiwen' ? 'rgba(251,249,244,0.34)' : 'rgba(130,59,42,0.28)'}" stroke-width="0.7"/>
  ${textSvg}
</svg>`;
}
