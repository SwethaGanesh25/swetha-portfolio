import { useEffect, useRef } from 'react';

export default function Spotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const light = ref.current;
    const area = light?.closest('section');
    if (!light || !area) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMove = (event) => {
      const rect = area.getBoundingClientRect();
      light.style.setProperty('--x', `${event.clientX - rect.left}px`);
      light.style.setProperty('--y', `${event.clientY - rect.top}px`);
      light.style.opacity = '1';
    };

    const handleLeave = () => {
      light.style.opacity = '0';
    };

    area.addEventListener('pointermove', handleMove);
    area.addEventListener('pointerleave', handleLeave);

    return () => {
      area.removeEventListener('pointermove', handleMove);
      area.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(520px circle at var(--x) var(--y), rgb(242 181 68 / 0.10), transparent 70%)',
      }}
    />
  );
}