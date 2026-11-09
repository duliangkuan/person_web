'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import BootSequence from './BootSequence';
import CursorBlock from './CursorBlock';
import CyberGrid from './CyberGrid';

const NeuralFlux = dynamic(() => import('./NeuralFlux'), { ssr: false });

function hasFastWebGL() {
  if (!window.matchMedia('(pointer: fine)').matches) return false;
  try {
    const context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function GeekEffects() {
  const [showBoot, setShowBoot] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [shader, setShader] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setAnimated(!motion.matches);
      setShader(!motion.matches && hasFastWebGL());
      if (motion.matches) setShowBoot(false);
    };
    update();
    setShowBoot(!motion.matches && !window.location.hash);
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  return (
    <>
      {shader && <NeuralFlux />}
      <CyberGrid />
      <div className="noise" />
      <div className="scanlines" />
      <div className="vignette" />
      {showBoot && <BootSequence onExit={() => setShowBoot(false)} />}
      {animated && <CursorBlock />}
    </>
  );
}
