'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type MotionValue = { enabled: boolean; ready: boolean; reduced: boolean; toggle: () => void };
const MotionContext = createContext<MotionValue>({ enabled: false, ready: false, reduced: false, toggle: () => {} });

export function useMotion() { return useContext(MotionContext); }

export function MotionProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const enabled = ready && preference && !reduced;

  useEffect(() => {
    try { setPreference(localStorage.getItem('inde-motion') !== 'off'); } catch {}
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    setReady(true);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (ready) document.documentElement.classList.toggle('motion-off', !enabled);
  }, [enabled, ready]);

  function toggle() {
    const next = !preference;
    setPreference(next);
    try { localStorage.setItem('inde-motion', next ? 'on' : 'off'); } catch {}
  }

  return <MotionContext.Provider value={{ enabled, ready, reduced, toggle }}>{children}</MotionContext.Provider>;
}
