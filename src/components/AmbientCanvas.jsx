import { useEffect, useRef } from 'react';
import { useNexus } from '../context/nexusContext';

const PALETTES = {
  quantum: { a: '139, 92, 246', b: '34, 211, 238' },
  daylight: { a: '99, 102, 241', b: '8, 145, 178' },
  emerald: { a: '16, 185, 129', b: '34, 211, 238' },
  solar: { a: '245, 158, 11', b: '251, 113, 133' },
};

export default function AmbientCanvas() {
  const canvasRef = useRef(null);
  const themeRef = useRef('quantum');
  const { theme } = useNexus();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const count = Math.min(70, Math.max(34, Math.floor((w * h) / 24000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.5 + 0.6,
      secondary: idx % 3 === 0,
    }));

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    let raf;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const pal = PALETTES[themeRef.current] || PALETTES.quantum;

      for (let i = 0; i < nodes.length; i += 1) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 150 && md > 1) {
          // Gentle magnetic swirl around cursor
          p.x += ((mouse.x - p.x) / md) * 0.25;
          p.y += ((mouse.y - p.y) / md) * 0.25;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.secondary ? pal.b : pal.a}, ${md < 160 ? 0.72 : 0.34})`;
        ctx.fill();

        if (md < 155) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${pal.b}, ${0.22 * (1 - md / 155)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const q = nodes[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${pal.a}, ${0.11 * (1 - d / 115)})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.85,
      }}
    />
  );
}
