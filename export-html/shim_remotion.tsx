// Minimal stand-in for `remotion`: the frame comes from a React context driven by entry.tsx.
import React, {createContext, useContext} from 'react';

export type FrameConfig = {frame: number; width: number; height: number; fps: number; durationInFrames: number};
export const FrameCtx = createContext<FrameConfig>({frame: 0, width: 1080, height: 1920, fps: 30, durationInFrames: 1});

export const useCurrentFrame = () => useContext(FrameCtx).frame;
export const useVideoConfig = () => {
  const {width, height, fps, durationInFrames} = useContext(FrameCtx);
  return {width, height, fps, durationInFrames};
};
export const AbsoluteFill: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({style, children, ...rest}) => (
  <div style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'hidden', ...style}} {...rest}>
    {children}
  </div>
);
export const Audio: React.FC<any> = () => null;
export const staticFile = (p: string) => p;
export const delayRender = () => 1;
export const continueRender = () => {};
export const getInputProps = () => ({});
