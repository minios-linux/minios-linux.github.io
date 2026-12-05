import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

// A seamless noise tile. Moving through it upwards gives the flame a continuous
// flow; sampling it a second time bends the tips without moving the hot rim.
function makeNoise() {
  const lattice = Float32Array.from({ length: 32 * 32 }, () => Math.random());
  const tile = new Float32Array(256 * 256);
  const smooth = (x: number) => x * x * (3 - 2 * x);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const at = (x: number, y: number) => lattice[(y & 31) * 32 + (x & 31)];
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const i = x >> 3, j = y >> 3, u = smooth((x % 8) / 8), v = smooth((y % 8) / 8);
      tile[y * 256 + x] = mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v);
    }
  }
  return (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const a = (iy & 255) << 8, b = ((iy + 1) & 255) << 8;
    const left = ix & 255, right = (ix + 1) & 255;
    return mix(mix(tile[a + left], tile[a + right], x - ix), mix(tile[b + left], tile[b + right], x - ix), y - iy);
  };
}

export default function ReleaseFire() {
  const { theme } = useTheme();
  const ref = useRef<HTMLCanvasElement>(null);
  const setLightPalette = useRef<((light: boolean) => void) | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const badge = canvas.parentElement!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const noise = makeNoise();
    let frame = 0, visible = false, previous = 0, time = 0, light = false;
    let paint: (t: number) => void;

    setLightPalette.current = (next) => {
      if (light === next) return;
      light = next;
      // Recolor the same frame, even when reduced motion has stopped the loop.
      paint?.(time);
    };

    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
      const bw = badge.offsetWidth, bh = badge.offsetHeight;
      const radius = Math.min(bh / 2, 20);
      const image = ctx!.createImageData(canvas.width, canvas.height);
      const pixels: { i: number; x: number; y: number; d: number; rise: number }[] = [];
      for (let row = 0; row < image.height; row++) {
        for (let col = 0; col < image.width; col++) {
          const x = (col + .5) / scale, y = (row + .5) / scale;
          // Signed distance to the rounded border; leave its interior clear.
          const dx = Math.abs(x - w / 2) - bw / 2 + radius;
          const dy = Math.abs(y - h / 2) - bh / 2 + radius;
          const d = Math.hypot(Math.max(0, dx), Math.max(0, dy)) + Math.min(Math.max(dx, dy), 0) - radius;
          const rise = Math.max(0, Math.min(1, (h / 2 - y) / bh + .5));
          if (d >= 0 && d < 5 + 23 * rise) pixels.push({ i: (row * image.width + col) * 4, x, y, d, rise });
        }
      }

      paint = (t: number) => {
        time = t;
        for (const { i, x, y, d, rise } of pixels) {
          const flow = noise(x * .42, y * .50 + t * 14);
          const curl = x + d * (flow - .44) * 2.4;
          const ridge = 1 - Math.abs(2 * noise(curl * .96, y * .48 + t * 21) - 1);
          const plume = (4 + 22 * flow) * ridge * ridge * ridge + 2.3 * noise(curl * 1.5, y * .85 + t * 25);
          const heat = Math.max(0, 1 - d / (1.4 + (.1 + .9 * rise * rise) * plume));
          if (light) {
            // Peach-gold near the badge fades to pale warm tips.
            image.data[i] = 255;
            image.data[i + 1] = 241 - 62 * heat;
            image.data[i + 2] = 220 - 105 * heat;
            image.data[i + 3] = 215 * Math.min(1, heat * 1.65);
          } else {
            image.data[i] = 234 + 45 * heat;
            image.data[i + 1] = 54 + 185 * heat * heat;
            image.data[i + 2] = 12 + 158 * heat ** 4;
            image.data[i + 3] = 255 * Math.min(1, heat * 3);
          }
        }
        ctx!.putImageData(image, 0, 0);

        // Sparse embers detach, drift upwards and fade independently of the rim.
        for (let n = 0; n < 4; n++) {
          const age = t / (2.1 + n * .27) + n * .63;
          const k = age % 1;
          const x = (w - bw) / 2 + radius + noise(Math.floor(age) * 19, n * 37) * (bw - 2 * radius);
          const y = (h - bh) / 2 - 4 - 20 * k;
          const fade = Math.sin(Math.PI * k) ** 2;
          ctx!.fillStyle = light ? `rgba(226,155,85,${.55 * fade})` : `rgba(255,157,61,${.85 * fade})`;
          ctx!.beginPath();
          ctx!.ellipse(x + 3 * Math.sin(k * 4 + n), y, light ? .6 : .7, (light ? 1.05 : 1.2) - .45 * k, .25, 0, Math.PI * 2);
          ctx!.fill();
        }
      };
      paint(motion.matches ? 0 : performance.now() / 1000);
    }

    function tick(now: number) {
      const interval = 1000 / 30;
      if (now - previous >= interval) {
        paint?.(now / 1000);
        previous = now - (now - previous) % interval;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (motion.matches) paint?.(0);
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const bounds = new ResizeObserver(resize);
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    bounds.observe(badge);
    viewport.observe(badge);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      setLightPalette.current = null;
      cancelAnimationFrame(frame);
      bounds.disconnect();
      viewport.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    setLightPalette.current?.(theme === 'light');
  }, [theme]);

  return <canvas className="release-fire" ref={ref} aria-hidden="true" />;
}
