import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";

// 1:1 square. 30fps. Voiceover 75.52s + 3s tail = 78.52s -> 2356 frames.
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Madrasa"
      component={Main}
      durationInFrames={2356}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};
