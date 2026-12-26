import React from 'react';
import { Composition } from 'remotion';
import { Hook, Nongol } from './Scenes';

const v = { durationInFrames: 48, fps: 24, width: 1080, height: 1920, defaultProps: { lapis: 'semua' as const } };
export const Root: React.FC = () => (
  <>
    <Composition id="LebahHook" component={Hook} {...v} />
    <Composition id="LebahNongol" component={Nongol} {...v} />
  </>
);
