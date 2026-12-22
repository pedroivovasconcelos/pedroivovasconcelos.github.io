/**
 * Short silent recordings over the project stills.
 *
 * With a mouse, a clip runs while the pointer (or keyboard focus) is on its
 * card. On touch screens the card nearest the middle of the screen plays once.
 * Clips last under five seconds and nothing downloads before it is needed.
 * With reduced motion or data saving on, the stills stay as they are.
 */
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
const hover = window.matchMedia('(hover: hover) and (pointer: fine)');

function build(shot) {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.disablePictureInPicture = true;
  video.tabIndex = -1;
  video.setAttribute('aria-hidden', 'true');
  for (const type of ['webm', 'mp4']) {
    const source = document.createElement('source');
    source.src = `${shot.dataset.clip}.${type}`;
    source.type = `video/${type}`;
    video.append(source);
  }
  video.addEventListener('playing', () => shot.classList.add('is-playing'));
  video.addEventListener('ended', () => shot.classList.remove('is-playing'));
  shot.append(video);
  return video;
}

function play(shot, loop) {
  if (still.matches || navigator.connection?.saveData) return;
  const video = shot.querySelector('video') ?? build(shot);
  video.loop = loop;
  video.play().catch(() => shot.classList.remove('is-playing'));
}

function stop(shot) {
  const video = shot.querySelector('video');
  shot.classList.remove('is-playing');
  if (!video) return;
  video.pause();
  if (video.readyState > 0) video.currentTime = 0;
}

function start() {
  const shots = [...document.querySelectorAll('[data-clip]:not([data-clip-ready])')];
  if (!shots.length) return;
  const seen = new WeakSet();

  for (const shot of shots) {
    shot.dataset.clipReady = 'true';
    const card = shot.closest('[data-clip-card]') ?? shot;
    card.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && play(shot, true));
    card.addEventListener('pointerleave', (event) => event.pointerType === 'mouse' && stop(shot));
    card.addEventListener('focusin', (event) => event.target.matches(':focus-visible') && play(shot, true));
    card.addEventListener('focusout', () => stop(shot));
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) {
          stop(target);
        } else if (!hover.matches && !seen.has(target)) {
          seen.add(target);
          play(target, false);
        }
      }
    },
    { rootMargin: '-35% 0px -35% 0px' },
  );
  shots.forEach((shot) => io.observe(shot));

  const onMotion = () => still.matches && shots.forEach(stop);
  still.addEventListener('change', onMotion);
  document.addEventListener(
    'astro:before-swap',
    () => {
      io.disconnect();
      still.removeEventListener('change', onMotion);
    },
    { once: true },
  );
}

document.addEventListener('astro:page-load', start);
start();
