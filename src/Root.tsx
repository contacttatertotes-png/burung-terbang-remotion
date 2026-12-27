import { Composition } from 'remotion';
import { BirdFlight } from './BirdFlight';
import { BOARD } from './ular/boardData';
import { Cover } from './ular/Cover';
import { UlarFilm } from './ular/Film';
import { FILM_FRAMES } from './ular/filmData';
import { KucingCover } from './kucing/Cover';
import { KucingBoard, KucingFilm } from './kucing/Film';
import { FILM_FRAMES as KUCING_FRAMES } from './kucing/filmData';
import { TongsengCover } from './tongseng/Cover';
import { KakiCover } from './kakiseribu/Cover';
import { KakiBoard, KakiFilm } from './kakiseribu/Film';
import { FILM_FRAMES as KAKI_FRAMES } from './kakiseribu/filmData';
import { OrenCover } from './oren/Cover';
import { OrenBoard, OrenFilm } from './oren/Film';
import { FILM_FRAMES as OREN_FRAMES } from './oren/filmData';
import { LalatCover } from './lalat/Cover';
import { LalatBoard, LalatFilm } from './lalat/Film';
import { FILM_FRAMES as LALAT_FRAMES } from './lalat/filmData';
import { TongsengBoard, TongsengFilm } from './tongseng/Film';
import { FILM_FRAMES as TONGSENG_FRAMES } from './tongseng/filmData';
import { Storyboard, SubTest, ULAR_TEST_FRAMES, UlarTest } from './ular/Board';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BirdFlight"
        component={BirdFlight}
        durationInFrames={1350} // 45 seconds at 30fps
        fps={30}
        width={1080}
        height={1920} // vertical for social media, change if needed
      />
      <Composition id="UlarTest" component={UlarTest} durationInFrames={ULAR_TEST_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="UlarStoryboard" component={Storyboard} durationInFrames={120} fps={30} width={1080} height={1920} />
      <Composition id="Ular" component={UlarFilm} durationInFrames={FILM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="UlarCover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="KucingCover" component={KucingCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="KucingStoryboard" component={KucingBoard} durationInFrames={120} fps={30} width={1080} height={1920} />
      <Composition id="Kucing" component={KucingFilm} durationInFrames={KUCING_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TongsengCover" component={TongsengCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="KakiCover" component={KakiCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="KakiStoryboard" component={KakiBoard} durationInFrames={120} fps={30} width={1080} height={1920} />
      <Composition id="Kaki" component={KakiFilm} durationInFrames={KAKI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="OrenStoryboard" component={OrenBoard} durationInFrames={150} fps={30} width={1080} height={1920} />
      <Composition id="OrenCover" component={OrenCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="Oren" component={OrenFilm} durationInFrames={OREN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LalatStoryboard" component={LalatBoard} durationInFrames={150} fps={30} width={1080} height={1920} />
      <Composition id="LalatCover" component={LalatCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="Lalat" component={LalatFilm} durationInFrames={LALAT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TongsengStoryboard" component={TongsengBoard} durationInFrames={150} fps={30} width={1080} height={1920} />
      <Composition id="Tongseng" component={TongsengFilm} durationInFrames={TONGSENG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SubTest" component={SubTest} durationInFrames={1} fps={30} width={1080} height={1920} />
    </>
  );
};