import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Vignette — topmost layer.
 */
export const Vignette: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.18) 100%)",
        pointerEvents: "none",
      }}
    />
  );
};
