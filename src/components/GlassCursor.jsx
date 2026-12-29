import React, { useEffect, useRef, useState } from 'react';

export default function GlassCursor() {
  const cursorRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (coarsePointer || reduceMotion) return undefined;

    let frame = 0;
    let x = -100;
    let y = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target.closest(
        'a, button, [role="button"], input, textarea, select, .glass-interactive'
      );
      setActive(Boolean(target));
    };

    const render = () => {
      currentX += (x - currentX) * 0.18;
      currentY += (y - currentY) * 0.18;
      cursorRef.current?.style.setProperty('transform', `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`);
      frame = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    frame = window.requestAnimationFrame(render);
    document.documentElement.classList.add('custom-cursor-enabled');

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove('custom-cursor-enabled');
    };
  }, []);

  return <div ref={cursorRef} className={`glass-cursor${active ? ' is-active' : ''}`} aria-hidden="true" />;
}
