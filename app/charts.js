// Arunika — hand-drawn canvas charts. No library: every chart is a few dozen
// lines of canvas code, so the first load stays small.

const INK = '#211a12';
const MUTED = '#7a6f5e';
const GRID = '#e5dccb';
const SUN = '#c2410f';
const TEAL = '#0f766e';
const GOLD = '#b45309';
const SAND = '#e8b04b';

// Size a canvas to its box and return a crisp 2d context.
export function setupCanvas(canvas) {
  const box = canvas.parentElement.getBoundingClientRect();
  const width = Math.max(280, Math.floor(box.width));
  const height = parseInt(canvas.dataset.height || '260', 10);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function niceMax(values) {
  const max = Math.max(...values);
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / pow) * pow;
}

function drawAxes(ctx, width, height, max, formatValue) {
  const padL = 46, padB = 28, padT = 10, padR = 8;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const v = (max * i) / 4;
    const y = padT + (height - padT - padB) * (1 - i / 4);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillText(formatValue(v), padL - 6, y);
  }
  return { padL, padB, padT, padR, plotW: width - padL - padR, plotH: height - padT - padB };
}

// Vertical bars with value labels on top.
export function drawBars(canvas, points, formatValue) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = niceMax(points.map((p) => p.value));
  const a = drawAxes(ctx, width, height, max, formatValue);
  const slot = a.plotW / points.length;
  const barW = Math.min(56, slot * 0.62);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  points.forEach((p, i) => {
    const x = a.padL + slot * i + (slot - barW) / 2;
    const h = (p.value / max) * a.plotH;
    const y = a.padT + a.plotH - h;
    ctx.fillStyle = p.color || (i === points.length - 1 ? SUN : TEAL);
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(formatValue(p.value), x + barW / 2, y - 6);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(String(p.label), x + barW / 2, height - 8);
  });
}

// A line with dots and value labels.
export function drawLine(canvas, points, formatValue) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = niceMax(points.map((p) => p.value));
  const min = Math.min(0, ...points.map((p) => p.value));
  const a = drawAxes(ctx, width, height, max, formatValue);
  const span = max - min;
  const xAt = (i) => a.padL + (a.plotW * i) / (points.length - 1);
  const yAt = (v) => a.padT + a.plotH * (1 - (v - min) / span);
  ctx.strokeStyle = SUN;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(xAt(i), yAt(p.value)) : ctx.lineTo(xAt(i), yAt(p.value))));
  ctx.stroke();
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.fillStyle = SUN;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(formatValue(p.value), xAt(i), yAt(p.value) - 10);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(String(p.label), xAt(i), height - 8);
  });
}

// Horizontal bars, best for ranked lists such as provinces.
export function drawRankBars(canvas, rows, formatValue) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = niceMax(rows.map((r) => r.value));
  const rowH = (height - 16) / rows.length;
  const labelW = 118;
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const y = 8 + rowH * i;
    const barY = y + 5;
    const barH = Math.max(10, rowH - 12);
    const barW = ((width - labelW - 64) * r.value) / max;
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, 0, barY + barH / 2);
    ctx.fillStyle = r.color || (i === 0 ? SUN : TEAL);
    ctx.beginPath();
    ctx.roundRect(labelW, barY, Math.max(2, barW), barH, [0, 4, 4, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(formatValue(r.value), labelW + Math.max(2, barW) + 8, barY + barH / 2);
    ctx.font = '12px system-ui, sans-serif';
  });
}

// A 100% split bar (two segments with labels), for shares such as urban/rural.
export function drawSplitBar(canvas, parts) {
  const { ctx, width, height } = setupCanvas(canvas);
  const barY = 34;
  const barH = 34;
  let x = 0;
  parts.forEach((p, i) => {
    const w = (width * p.value) / 100;
    ctx.fillStyle = p.color || (i === 0 ? SUN : TEAL);
    ctx.beginPath();
    ctx.roundRect(x, barY, Math.max(0, w - (i < parts.length - 1 ? 2 : 0)), barH, i === 0 ? [6, 0, 0, 6] : [0, 6, 6, 0]);
    ctx.fill();
    x += w;
  });
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let lx = 0;
  parts.forEach((p, i) => {
    ctx.fillStyle = INK;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(p.label + '  ' + p.value + '%', lx, barY + barH + 22);
    lx += (width * p.value) / 100;
    if (i < parts.length - 1) lx = Math.min(lx, width - 110);
  });
}

export const PALETTE = { INK, MUTED, GRID, SUN, TEAL, GOLD, SAND };
