import React from 'react';
import { Composition } from 'remotion';
import { Storyboard } from './Board';
import { BOARD } from './boardData';
import { Cover } from './Cover';
import { Film } from './Film';
import { FILM_FRAMES } from './filmData';

const v = { fps: 24, width: 1080, height: 1920, defaultProps: { lapis: 'semua' as const } };
export const Root: React.FC = () => (
  <>
    <Composition id="Storyboard" component={Storyboard} durationInFrames={Math.max(BOARD.length, ...BOARD.map((p) => p.rep + 1))} {...v} />
    <Composition id="Film" component={Film} durationInFrames={FILM_FRAMES} {...v} />
    <Composition id="Cover" component={Cover} durationInFrames={1} {...v} />
  </>
);
