import { Composition } from 'remotion';
import { BirdFlight } from './BirdFlight';
import { ULAR_TEST_FRAMES, UlarTest } from './ular/UlarTest';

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
    </>
  );
};