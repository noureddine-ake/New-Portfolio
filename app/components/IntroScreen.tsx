'use client';

import { useState, useEffect } from 'react';
import DecryptedText from './DecryptedText';

interface IntroScreenProps {
  onDone: () => void;
}

export default function IntroScreen({ onDone }: IntroScreenProps) {
  const [showLine2, setShowLine2] = useState(false);
  const [showLine3, setShowLine3] = useState(false);
  const [fading, setFading] = useState(false);

  const handleLine1Complete = () => {
    setTimeout(() => setShowLine2(true), 200);
  };

  const handleLine2Complete = () => {
    setTimeout(() => setShowLine3(true), 200);
  };

  const handleLine3Complete = () => {
    setTimeout(() => {
      setFading(true);
      setTimeout(onDone, 800);
    }, 1000);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div style={{ color: '#fff', textAlign: 'center' }}>
        <DecryptedText
          text="Hello there!"
          speed={40}
          sequential
          revealDirection="start"
          animateOn="view"
          onComplete={handleLine1Complete}
          parentClassName="block text-4xl tracking-widest font-light text-white/70 mb-6"
          className="text-white/70"
          encryptedClassName="text-white/20"
        />
        <br />
        {showLine2 && (
          <DecryptedText
            text="I am Noureddine Akebli"
            speed={35}
            sequential
            revealDirection="start"
            animateOn="view"
            onComplete={handleLine2Complete}
            parentClassName="block text-6xl font-black tracking-tight text-white mb-6"
            className="text-white"
            encryptedClassName="text-white/20"
          />
        )}
        <br />
        {showLine3 && (
          <DecryptedText
            text="Welcome to my space"
            speed={45}
            sequential
            revealDirection="start"
            animateOn="view"
            onComplete={handleLine3Complete}
            parentClassName="block text-2xl italic font-light tracking-widest text-zinc-400"
            className="text-zinc-400"
            encryptedClassName="text-zinc-700"
          />
        )}
      </div>
    </div>
  );
}
