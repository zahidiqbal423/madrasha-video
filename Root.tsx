import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";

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
