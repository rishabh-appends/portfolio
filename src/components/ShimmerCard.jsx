import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ShimmerCard({
  children,
  className = '',
  innerClassName = '',
  as = 'div',
  href,
  target,
  rel,
  onClick,
}) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const Wrapper = as === 'a' ? motion.a : motion.div;

  return (
    <Wrapper
      ref={cardRef}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group liquid-glass-card relative rounded-3xl transition-shadow duration-500 ${className}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-[22.5px] bg-white/95 shadow-[0_2px_16px_-4px_rgba(17,17,19,0.06)] backdrop-blur-md transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-14px_rgba(17,17,19,0.12)] ${innerClassName}`}
      >
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(197, 42, 69, 0.10), rgba(217, 106, 123, 0.07) 38%, rgba(241, 181, 189, 0.045) 62%, transparent 78%)`,
            }}
          />
        )}

        <div
          aria-hidden="true"
          className="shimmer-sheen shimmer-sheen-active pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </Wrapper>
  );
}
