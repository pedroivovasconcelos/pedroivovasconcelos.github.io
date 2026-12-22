/**
 * Live temperature loop on the home page.
 *
 * A first-order water heater with transport delay, held on target by a PI
 * controller with anti-windup. Everything runs in the browser at a fixed step.
 */
const DT = 0.05; // seconds per step
const WINDOW = 26; // seconds of paper on screen
const DELAY = 0.7; // seconds between heater and sensor
const TAU = 2.6; // heater time constant, seconds
const AMBIENT = 18; // °C
const POWER = 44; // °C the heater can add at 100%
const T_MIN = 14;
const T_MAX = 58;

function createLoop(target, gain) {
  const pipe = new Array(Math.round(DELAY / DT)).fill((target - AMBIENT) / POWER);
  const state = { t: 0, temp: target, target, gain, integral: (target - AMBIENT) / POWER, cold: 0, u: 0 };
  return {
    state,
    step() {
      const error = state.target - state.temp;
      const kp = 0.012 + 0.088 * state.gain;
      const ki = 0.006 + 0.034 * state.gain;
      const wanted = kp * error + state.integral;
      const u = Math.min(1, Math.max(0, wanted));
      if (u === wanted || Math.sign(error) !== Math.sign(wanted - u)) state.integral += ki * error * DT;
      pipe.push(u);
      const delivered = pipe.shift();
      state.cold *= Math.exp(-DT / 2.2);
      state.temp += ((AMBIENT + POWER * delivered - state.cold - state.temp) / TAU) * DT;
      state.u = u;
      state.t += DT;
      return { temp: state.temp, target: state.target, u };
    },
  };
}

function mount(root) {
  const canvas = root.querySelector('canvas');
  const targetInput = root.querySelector('[data-loop-target]');
  const targetOut = root.querySelector('[data-loop-target-out]');
  const gainInput = root.querySelector('[data-loop-gain]');
  const coldButton = root.querySelector('[data-loop-cold]');
  const pauseButton = root.querySelector('[data-loop-pause]');
  const ctx = canvas.getContext('2d');
  const labels = JSON.parse(root.dataset.labels);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const size = Math.round(WINDOW / DT);
  const loop = createLoop(38, Number(gainInput.value) / 100);
  let trace = [];
  let paused = reduced.matches;
  let visible = true;
  let last = 0;
  let owed = 0;
  let colors = {};
  let frame = 0;

  const push = () => {
    trace.push(loop.step());
    if (trace.length > size) trace.shift();
  };

  // Start with a page of real history: a target change, then cold water.
  loop.state.target = 34;
  for (let i = 0; i < size + 200; i += 1) {
    if (i === 330) loop.state.target = 42;
    if (i === 560) loop.state.cold = 16;
    push();
  }

  const readColors = () => {
    const css = getComputedStyle(root);
    for (const key of ['ink', 'ink-soft', 'red', 'blue', 'paper']) colors[key] = css.getPropertyValue(`--${key}`).trim();
  };

  function draw() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const right = w - (w < 700 ? 46 : 96);
    const heaterTop = h * 0.8;
    const y = (temp) => heaterTop - 8 - ((temp - T_MIN) / (T_MAX - T_MIN)) * (heaterTop - 16);
    const x = (i) => right - ((trace.length - 1 - i) / (size - 1)) * right;

    const stroke = (pick, color, width, dash = []) => {
      ctx.beginPath();
      trace.forEach((p, i) => (i ? ctx.lineTo(x(i), pick(p)) : ctx.moveTo(x(i), pick(p))));
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const heat = (p) => h - 6 - p.u * (h - heaterTop - 12);
    ctx.beginPath();
    ctx.moveTo(0, h);
    trace.forEach((p, i) => ctx.lineTo(x(i), heat(p)));
    ctx.lineTo(right, h);
    ctx.closePath();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = colors.blue;
    ctx.fill();
    ctx.globalAlpha = 1;
    stroke(heat, colors.blue, 1.75);
    stroke((p) => y(p.target), colors.ink, 1.5, [7, 6]);
    stroke((p) => y(p.temp), colors.red, w < 700 ? 3 : 4);

    const now = trace[trace.length - 1];
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(right, y(loop.state.target));
    ctx.lineTo(w, y(loop.state.target));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = colors.red;
    ctx.beginPath();
    ctx.arc(right, y(now.temp), w < 700 ? 6 : 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `600 ${w < 700 ? 13 : 15}px Archivo, sans-serif`;
    ctx.fillStyle = colors.red;
    ctx.textAlign = 'left';
    const close = Math.abs(y(now.temp) - y(loop.state.target)) < 26;
    const labelShift = !close ? 5 : now.temp >= loop.state.target ? -12 : 24;
    ctx.fillText(`${Math.round(now.temp)}°C`, right + 13, y(now.temp) + labelShift);
    ctx.fillStyle = colors['ink-soft'];
    ctx.font = `500 ${w < 700 ? 12 : 14}px Archivo, sans-serif`;
    const pad = Math.max(16, (w - 1240) / 2);
    ctx.fillText(labels.heater, pad, heaterTop + 8);
  }

  function tick(time) {
    frame = 0;
    if (paused || !visible) return;
    owed += Math.min(0.1, (time - last) / 1000 || 0);
    last = time;
    while (owed >= DT) {
      push();
      owed -= DT;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  const run = () => {
    if (!frame && !paused && visible) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  // While paused, an action still shows its full result: draw the next page at once.
  const react = () => {
    if (paused) for (let i = 0; i < size * 0.6; i += 1) push();
    draw();
  };

  const showTarget = () => {
    targetInput.value = String(Math.round(loop.state.target));
    targetOut.textContent = `${Math.round(loop.state.target)}°C`;
  };
  const showPause = () => {
    pauseButton.textContent = paused ? labels.resume : labels.pause;
  };

  targetInput.addEventListener('input', () => {
    loop.state.target = Number(targetInput.value);
    showTarget();
    react();
  });
  gainInput.addEventListener('input', () => {
    loop.state.gain = Number(gainInput.value) / 100;
    react();
  });
  coldButton.addEventListener('click', () => {
    loop.state.cold = 22;
    react();
  });
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    showPause();
    run();
  });

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(draw);
  ro.observe(canvas);
  const mo = new MutationObserver(() => {
    readColors();
    draw();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener(
    'astro:before-swap',
    () => {
      cancelAnimationFrame(frame);
      paused = true;
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    },
    { once: true },
  );

  readColors();
  showTarget();
  showPause();
  draw();
  document.fonts?.ready.then(draw);
  run();
}

function start() {
  document.querySelectorAll('[data-loop]').forEach((root) => {
    if (root.dataset.loopReady) return;
    root.dataset.loopReady = 'true';
    mount(root);
  });
}

document.addEventListener('astro:page-load', start);
start();
