// Zero-UI player for the bridge short. Autoplays at 30 fps; window.__player.setFrame(n) seeks for frame-exact capture.
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {FrameCtx} from './shim_remotion';
import {BridgeShort, BRIDGE_FRAMES} from '../templates/bridge/Bridge';

const FPS = 30, WIDTH = 1080, HEIGHT = 1920, TOTAL = BRIDGE_FRAMES;
const hash = window.location.hash.match(/f=(\d+)/);
const initFrame = hash ? Math.max(0, Math.min(TOTAL - 1, Number(hash[1]))) : 0;
const manual = /manual/.test(window.location.hash) || !!hash; // #manual or #f=N: no autoplay (used by capture)

const App: React.FC = () => {
  const [frame, setFrame] = useState(initFrame);
  const [playing, setPlaying] = useState(!manual);
  const [scale, setScale] = useState(1);
  const frameRef = useRef(initFrame);
  frameRef.current = frame;

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / WIDTH, window.innerHeight / HEIGHT));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    (window as any).__player = {
      setFrame: (f: number) => { setPlaying(false); setFrame(Math.max(0, Math.min(TOTAL - 1, Math.round(f)))); },
      play: () => setPlaying(true),
      pause: () => setPlaying(false),
      getFrame: () => frameRef.current,
      ready: () => document.querySelectorAll('canvas').length > 0,
      total: TOTAL,
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = performance.now(), acc = 0;
    const step = 1000 / FPS;
    const tick = (now: number) => {
      acc += Math.min(100, now - last); last = now;
      if (acc >= step) { const n = Math.floor(acc / step); acc -= n * step; setFrame((p) => (p + n) % TOTAL); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div style={{position: 'fixed', inset: 0, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <div style={{width: WIDTH * scale, height: HEIGHT * scale, position: 'relative', overflow: 'hidden'}}>
        <div style={{width: WIDTH, height: HEIGHT, position: 'absolute', top: 0, left: 0, transformOrigin: 'top left', transform: `scale(${scale})`}}>
          <FrameCtx.Provider value={{frame, width: WIDTH, height: HEIGHT, fps: FPS, durationInFrames: TOTAL}}>
            <BridgeShort />
          </FrameCtx.Provider>
        </div>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(<App />);
