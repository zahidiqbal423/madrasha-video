import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme } from "../theme";

interface StaggeredTextProps {
  words: string[];
  delay?: number;
  per?: number;
  fontSize?: number;
  lineHeight?: number;
  glow?: boolean;
  color?: string;
  maxWidth?: number;
}

/**
 * Word-by-word reveal. Each word enters with opacity + translateY + scale together
 * (never a lone fade), staggered 3-4 frames apart, then keeps breathing forever.
 */
export const StaggeredText: React.FC<StaggeredTextProps> = ({
  words,
  delay = 0,
  per = 4,
  fontSize = 48,
  lineHeight = 1.5,
  glow = false,
  color = theme.colors.text,
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: `${Math.round(fontSize * 0.34)}px ${Math.round(fontSize * 0.42)}px`,
        width: maxWidth,
        textAlign: "center",
        fontFamily: theme.fonts.display,
        fontWeight: 800,
        fontSize,
        lineHeight,
        color,
        pointerEvents: "none",
      }}
    >
      {words.map((word, i) => {
        const p = spring({
          frame: frame - delay - i * per,
          fps,
          config: theme.spring.snappy,
        });
        // Idle micro-motion after landing — nothing ever sits still
        const breathe = 1 + Math.sin(frame / 20 + i * 0.8) * 0.014;
        const float = Math.sin(frame / 26 + i * 0.7) * 2.4;

        const opacity = interpolate(p, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const shiftY = interpolate(p, [0, 1], [46, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = interpolate(p, [0, 1], [0.86, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${shiftY}px) scale(${scale * breathe}) translateY(${float}px)`,
              textShadow: glow
                ? `0 0 20px ${theme.colors.primary}aa, 0 0 42px ${theme.colors.primary}55`
                : `0 1px 2px rgba(255,255,255,0.6)`,
              whiteSpace: "pre",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
