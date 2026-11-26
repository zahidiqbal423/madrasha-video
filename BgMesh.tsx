import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";
import { theme } from "../theme";

/**
 * Moving background — never flat. Two brand-colored blobs drift, and a soft
 * third element adds depth. Everything is in constant slow motion.
 */
export const BgMesh: React.FC = () => {
  const frame = useCurrentFrame();

  const d1x = Math.sin(frame / 60) * 90;
  const d1y = Math.cos(frame / 70) * 70;
  const d2x = Math.cos(frame / 50) * 110;
  const d2y = Math.sin(frame / 80) * 60;
  const pulse1 = Math.round((0.30 + Math.sin(frame / 45) * 0.12) * 255)
    .toString(16)
    .padStart(2, "0");
  const pulse2 = Math.round((0.22 + Math.cos(frame / 55) * 0.10) * 255)
    .toString(16)
    .padStart(2, "0");

  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          top: -350 + d1y,
          left: -300 + d1x,
          filter: "blur(70px)",
          background: `radial-gradient(circle, ${theme.colors.primary}${pulse1}, transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          bottom: -300 + d2y,
          right: -250 + d2x,
          filter: "blur(80px)",
          background: `radial-gradient(circle, ${theme.colors.accent}${pulse2}, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          top: 40 + Math.sin(frame / 90) * 30,
          left: 600 + Math.cos(frame / 100) * 40,
          filter: "blur(90px)",
          background: `radial-gradient(circle, rgba(0,128,64,0.10), transparent 60%)`,
        }}
      />
    </AbsoluteFill>
  );
};
