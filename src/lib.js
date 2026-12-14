import { useEffect, useRef, useState } from 'react';

export const asset = (name) => globalThis.__VX_ASSETS?.[name] ?? `./assets/${name}`;

export const go = (id) => (e) => {
  e?.preventDefault?.();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Canvas loop: retina aware, screen se bahar hone par pause (mobile battery ke liye) */
export function useCanvas(draw) {
  const ref = useRef(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    let raf = 0, visible = true, w = 0, h = 0, last = 0, t = 0;
    const still = reducedMotion();
    const paint = () => { ctx.clearRect(0, 0, w, h); drawRef.current(ctx, w, h, t); };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    const loop = (now) => {
      t += Math.min(0.05, (now - (last || now)) / 1000); last = now;
      paint();
      raf = visible && !still ? requestAnimationFrame(loop) : 0;
    };
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !still) { last = 0; raf = requestAnimationFrame(loop); }
    });
    io.observe(canvas);
    resize();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return ref;
}

/* 0 → 1: element screen me kitna andar aa chuka hai */
export function useScrollProgress(start = 0.95, end = 0.35) {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (reducedMotion()) { setP(1); return; }
    const on = () => {
      const r = ref.current.getBoundingClientRect(), vh = window.innerHeight;
      setP(Math.max(0, Math.min(1, (vh * start - r.top) / (vh * (start - end)))));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [start, end]);
  return [ref, p];
}
