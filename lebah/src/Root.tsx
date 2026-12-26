import React from 'react';
import { Composition } from 'remotion';
import { Storyboard } from './Board';
import { Cover } from './Cover';

const v = { fps: 24, width: 1080, height: 1920, defaultProps: { lapis: 'semua' as const } };
export const Root: React.FC = () => (
  <>
    <Composition id="LebahStoryboard" component={Storyboard} durationInFrames={120} {...v} />
    <Composition id="LebahCover" component={Cover} durationInFrames={1} {...v} />
  </>
);
