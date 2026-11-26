import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

/**
 * Color grade overlay — renders above content, below grain/vignette.
 * Soft-light brand green wash to unify every asset under one Islamic look.
 */
export const Grade: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backgroundColor: theme.colors.primary,
          mixBlendMode: "soft-light",
          opacity: 0.14,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.06), transparent 30%, transparent 70%, rgba(0,0,0,0.14))",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
