// Simulation video: loops by itself, sped up, and its background colour is made transparent.
const SPEED = 3;       // 1 = normal speed, 2 = twice as fast
const TOLERANCE = 70;  // how close to the background colour counts as background (raise if a halo remains)
const SOFT = 50;       // soft edge between background and picture
const MAX_W = 960;     // processing width: lower = smoother on slow phones

const media = document.querySelector('.media');
const video = document.querySelector('#sim');
const canvas = document.querySelector('#view');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let bg = null, lastTime = -1;

const start = () => { video.playbackRate = SPEED; if (!reduced) video.play().catch(() => {}); };

// Background colour = average of the four corners of the first frame
function sampleBg(d, w, h) {
  const s = [0, 0, 0]; let n = 0;
  for (const [cx, cy] of [[0, 0], [w - 4, 0], [0, h - 4], [w - 4, h - 4]])
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const p = ((cy + y) * w + cx + x) * 4;
      s[0] += d[p]; s[1] += d[p + 1]; s[2] += d[p + 2]; n++;
    }
  return s.map(v => v / n);
}

function draw() {
  if (video.readyState < 2 || video.currentTime === lastTime) return;
  lastTime = video.currentTime;
  const scale = Math.min(1, MAX_W / video.videoWidth);
  const w = Math.round(video.videoWidth * scale), h = Math.round(video.videoHeight * scale);
  if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
  ctx.drawImage(video, 0, 0, w, h);
  try {
    const img = ctx.getImageData(0, 0, w, h), d = img.data;
    if (!bg) bg = sampleBg(d, w, h);
    const t2 = TOLERANCE * TOLERANCE, s2 = (TOLERANCE + SOFT) ** 2;
    for (let p = 0; p < d.length; p += 4) {
      const dr = d[p] - bg[0], dg = d[p + 1] - bg[1], db = d[p + 2] - bg[2];
      const dist = dr * dr + dg * dg + db * db;
      if (dist < t2) d[p + 3] = 0;
      else if (dist < s2) d[p + 3] = 255 * (Math.sqrt(dist) - TOLERANCE) / SOFT;
    }
    ctx.putImageData(img, 0, 0);
  } catch {
    media.classList.add('plain');   // processing not allowed (e.g. file opened without a server)
  }
}

function loop() {
  draw();
  if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(loop);
  else requestAnimationFrame(loop);
}

video.addEventListener('loadedmetadata', start);
video.addEventListener('canplay', () => { start(); loop(); }, { once: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
addEventListener('pageshow', e => { if (e.persisted) { video.currentTime = 0; start(); } });
addEventListener('pointerdown', () => { if (video.paused) start(); }, { once: true });  // if autoplay was blocked

video.addEventListener('error', () => {
  const p = document.createElement('p');
  p.className = 'media-error';
  p.textContent = 'The simulation video could not load. Check that videos/simulation.mp4 exists.';
  media.replaceWith(p);
});
