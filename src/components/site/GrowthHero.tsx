'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useMotion } from './motion';

const GrowthScene = dynamic(() => import('./GrowthScene'), {
  ssr: false,
  loading: () => (
    <span className="nd-scene-loading" role="status">
      Preparing the 3D scene…
    </span>
  ),
});

class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function GrowthHero() {
  const [explore, setExplore] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting && !document.hidden),
      { threshold: 0.05 },
    );
    const sync = () =>
      setVisible(
        !document.hidden &&
          !!root.current &&
          root.current.getBoundingClientRect().bottom > 0 &&
          root.current.getBoundingClientRect().top < innerHeight,
      );
    if (root.current) observer.observe(root.current);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  function showScene() {
    setFailed(false);
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2');
      if (!context) {
        setFailed(true);
        return;
      }
      context.getExtension('WEBGL_lose_context')?.loseContext();
      setExplore(true);
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className="nd-hero-stage" ref={root} data-hero-art>
      <div className="nd-hero-stage-top">
        <span>
          <i /> THE CONNECTED GROWTH SYSTEM
        </span>
        <span aria-hidden="true">INDE / 3D STUDY</span>
      </div>
      <div className="nd-hero-artwork">
        <Image
          src="/media/inde-connected-3d.webp"
          alt="A tactile 3D growth system: an orange route connects a navy brand arch, an acrylic digital experience and ascending campaign bars"
          fill
          preload
          sizes="(max-width: 900px) 100vw, 55vw"
          className={
            explore && loaded
              ? 'nd-hero-image nd-hero-image-hidden'
              : 'nd-hero-image'
          }
        />
        {explore && (
          <div
            className="nd-webgl"
            aria-hidden="true"
            data-scene-loaded={loaded}
            data-scene-animating={enabled && visible}
          >
            <SceneBoundary
              onError={() => {
                setFailed(true);
                setExplore(false);
                setLoaded(false);
              }}
            >
              <GrowthScene
                animate={enabled && visible}
                onReady={() => setLoaded(true)}
                onFailure={() => {
                  setFailed(true);
                  setExplore(false);
                  setLoaded(false);
                }}
              />
            </SceneBoundary>
          </div>
        )}
      </div>
      <div className="nd-hero-stage-bottom">
        <p>
          {explore && loaded
            ? 'Move your pointer to explore.'
            : 'From the first idea'}
          <br />
          <strong>
            {explore && loaded
              ? 'One connected system.'
              : 'to the next opportunity.'}
          </strong>
        </p>
        <button
          type="button"
          onClick={() => {
            if (explore) {
              setExplore(false);
              setLoaded(false);
            } else showScene();
          }}
          aria-pressed={explore}
        >
          {explore ? 'Back to still' : 'Explore in 3D'}
          <span aria-hidden="true">{explore ? '×' : '↗'}</span>
        </button>
      </div>
      {failed && (
        <p className="nd-scene-status" role="status">
          3D isn’t available in this browser. You can explore all services
          below.
        </p>
      )}
      <noscript>
        <style>{'.nd-hero-stage-bottom button{display:none}'}</style>
      </noscript>
    </div>
  );
}
