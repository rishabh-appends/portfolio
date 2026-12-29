import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function AtmosphericBackground() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!ref.current || reduceMotion) return;

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (coarsePointer) return;

    let targetX = 50;
    let targetY = 40;
    let currentX = 50;
    let currentY = 40;
    let frame = 0;

    const onPointerMove = (event) => {
      targetX = (event.clientX / window.innerWidth) * 100;
      targetY = (event.clientY / window.innerHeight) * 100;
    };

    const render = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      ref.current?.style.setProperty('--pointer-x', `${currentX.toFixed(2)}%`);
      ref.current?.style.setProperty('--pointer-y', `${currentY.toFixed(2)}%`);
      frame = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    frame = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <div ref={ref} className="atmospheric-background" aria-hidden="true">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />
      <div className="film-grain" />
    </div>
  );
}
