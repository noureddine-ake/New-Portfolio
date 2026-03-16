'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import ModelViewer from './ModelViewer';

export default function FloatingCar({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    gsap.set(ref.current, { x: '120%', opacity: 0 });
    initialized.current = true;
  }, []);

  useEffect(() => {
    if (!initialized.current || !ref.current) return;
    gsap.to(ref.current, {
      x: active ? '0%' : '120%',
      opacity: active ? 1 : 0,
      duration: active ? 1.0 : 0.8,
      ease: 'power2.inOut',
    });
  }, [active]);

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 60,
        width: 'clamp(280px, 28vw, 420px)',
        aspectRatio: '4 / 3',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '1rem',
        overflow: 'hidden',
        willChange: 'transform, opacity',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '0.75rem',
          left: '0.875rem',
          zIndex: 1,
          fontSize: '0.55rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
          pointerEvents: 'none',
          fontFamily: 'inherit',
        }}
      >
        Car Concept
      </span>
      <ModelViewer width="100%" height="100%" />
    </div>
  );
}
