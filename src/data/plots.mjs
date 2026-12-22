/**
 * Small drawings for the early projects. Each one is computed from the rule
 * the original program implements; none of them is recorded data.
 * viewBox is 0 0 320 160. Classes: red, blue, ink, soft, wash.
 */
const line = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
const range = (n) => Array.from({ length: n }, (_, i) => i);

/** Second-order step response settling on a set point. */
function shower() {
  const z = 0.32;
  const w = 7.5;
  const wd = w * Math.sqrt(1 - z * z);
  const y = (t) => (t < 0 ? 0 : 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w * Math.sin(wd * t)) / wd));
  const pts = range(161).map((i) => [i * 2, 134 - 82 * y((i - 26) / 60)]);
  return `<path class="ink dash" d="M0 134H52V52H320"/><path class="red" d="${line(pts)}"/>`;
}

/** Strong acid and strong base titration curve, pH against base flow. */
function ph() {
  const pts = range(161).map((i) => {
    const e = (i - 80) / 80 * 0.01;
    const h = (-e + Math.sqrt(e * e + 4e-14)) / 2;
    return [i * 2, 150 - (-Math.log10(h) / 14) * 140];
  });
  return `<path class="ink dash" d="M0 80H320"/><path class="red" d="${line(pts)}"/><circle class="dot" cx="160" cy="80" r="6"/>`;
}

/** Acceleration magnitude: 1 g at rest, below 0.5 g while falling, then impact. */
function fall() {
  const g = (i) => {
    if (i < 78) return 1 + 0.07 * Math.sin(i * 0.55) + 0.04 * Math.sin(i * 1.7);
    if (i < 98) return Math.max(0.08, 1 - (i - 78) * 0.16);
    if (i < 104) return 0.08 + (i - 98) * 0.42;
    return 1 + 1.4 * Math.exp(-(i - 104) / 7) * Math.cos((i - 104) * 0.7);
  };
  const pts = range(161).map((i) => [i * 2, 142 - g(i) * 52]);
  return `<rect class="wash" x="163" y="0" width="36" height="160"/><path class="ink dash" d="M0 116H320"/><path class="red" d="${line(pts)}"/>`;
}

/** Followers keep a gap behind the leader: position over time, three cars. */
function convoy() {
  const lead = (t) => (t < 60 ? t * 0.9 : t < 95 ? 54 + (t - 60) * 0.25 : 62.75 + (t - 95) * 0.95);
  const cars = [range(161).map(lead)];
  for (const gap of [14, 14]) {
    const front = cars[cars.length - 1];
    let x = -gap;
    cars.push(front.map((f) => (x += (f - gap - x) * 0.09)));
  }
  const kinds = ['red', 'blue', 'ink'];
  return cars.map((c, k) => `<path class="${kinds[k]}" d="${line(c.map((v, i) => [i * 2, 126 - v]))}"/>`).join('');
}

/** Formation, shields, shot and ship on the game grid. */
function invaders() {
  const alien = ['00100100', '00011000', '01111110', '11011011', '11111111', '01011010', '10000001'];
  const cell = (x, y, s, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
  const sprite = (ox, oy, s, cls) => alien.map((row, r) => [...row].map((c, i) => (c === '1' ? cell(ox + i * s, oy + r * s, s, cls) : '')).join('')).join('');
  const rows = range(2).map((r) => range(6).map((c) => sprite(38 + c * 42, 16 + r * 34, 3, r ? 'fill-blue' : 'fill-red')).join('')).join('');
  const shields = range(3).map((i) => `<path class="fill-soft" d="M${62 + i * 80} 118v-10l6-6h24l6 6v10h-10v-5h-16v5z"/>`).join('');
  return `${rows}<path class="red" d="M160 122V98"/>${shields}<path class="fill-ink" d="M144 148v-8h12v-6h8v6h12v8z"/>`;
}

export const plots = { shower, ph, fall, convoy, invaders };
