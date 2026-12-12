// Stand-in for `@remotion/three`: a plain R3F canvas with a fixed pixel buffer.
import React from 'react';
import {Canvas} from '@react-three/fiber';

type Props = {width: number; height: number; children?: React.ReactNode; shadows?: any; gl?: any; camera?: any; dpr?: number; style?: React.CSSProperties};

export const ThreeCanvas: React.FC<Props> = ({width, height, children, shadows, gl, camera, dpr, style}) => (
  <div style={{width, height, position: 'relative', ...style}}>
    <Canvas
      shadows={shadows}
      dpr={dpr ?? 1}
      resize={{offsetSize: true, scroll: false, debounce: 0}}
      gl={{antialias: false, preserveDrawingBuffer: true, ...(gl || {})}}
      camera={camera}
      style={{width, height, display: 'block'}}
      onCreated={({gl: renderer}) => renderer.setSize(width, height, false)}
    >
      {children}
    </Canvas>
  </div>
);
