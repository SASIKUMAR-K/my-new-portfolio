import { useEffect, useRef, useState } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef({ x: -100, y: -100 });
  const [hoverState, setHoverState] = useState({ active: false, label: '' });
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const move = (e) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${clicking ? 0.55 : 1})`;
      }

      const target = e.target?.closest?.('a, button, input, textarea, [role="button"], [data-cursor]');
      if (target) {
        const customLabel = target.getAttribute('data-cursor') || '';
        setHoverState((prev) =>
          prev.active && prev.label === customLabel ? prev : { active: true, label: customLabel }
        );
      } else {
        setHoverState((prev) => (prev.active ? { active: false, label: '' } : prev));
      }
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    let raf;
    const animate = () => {
      trailRef.current.x += (posRef.current.x - trailRef.current.x) * 0.16;
      trailRef.current.y += (posRef.current.y - trailRef.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trailRef.current.x}px, ${trailRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [clicking]);

  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${hoverState.active ? 'is-hover' : ''}`} />
      <div
        ref={ringRef}
        className={`cursor-ring ${hoverState.active ? 'is-hover' : ''} ${clicking ? 'is-clicking' : ''}`}
      >
        <span className="reticle-corner rc-tl" />
        <span className="reticle-corner rc-tr" />
        <span className="reticle-corner rc-bl" />
        <span className="reticle-corner rc-br" />
        {hoverState.label && <span className="cursor-label mono">{hoverState.label}</span>}
      </div>
    </>
  );
}
