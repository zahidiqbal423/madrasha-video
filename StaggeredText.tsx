import React from "react";
import { useCurrentFrame, interpolate, spring, AbsoluteFill } from "remotion";
import { theme } from "../theme";

/**
 * Staggered word-by-word reveal. Every word animates opacity + translateY + scale
 * together with a spring entrance. After landing, it keeps breathing (idle motion).
 * Glow applied to hero words. Nothing is ever static.
 */
interface StaggeredTextProps {
  words: string[];           // array of words (Bengali supported)
  delay?: number;            // start frame offset
  per?: number;              // frames between each word
  fontSize?: number;
  lineHeight?: number;
  glow?: boolean;            // apply glow (hero)
  color?: string;
  y?: number;
  maxWidth?: number;
}

export const StaggeredText: React.FC<StaggeredTextProps> = ({
  words,
  delay = 0,
  per = 4,
  fontSize = 48,
  lineHeight = 1.15,
  glow = false,
  color = theme.colors.text,
  y = 0,
  maxWidth,
}) => {
  const frame = useCurrentFrame();
  const { fps } = { fps: 30 };

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: "50%",
        transform: "translateX(-50%)",
        textAlign: "center",
        fontFamily: theme.fonts.display,
        fontWeight: "800",
        fontSize,
        lineHeight,
        color,
        maxWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: Math.round(fontSize * 0.18),
        pointerEvents: "none",
      }}
    >
      {words.map((word, i) => {
        const p = spring({
          frame: frame - delay - i * per,
          fps,
          config: theme.spring.snappy,
        });
        // Idle breathing after entrance: scale + float never stop
        const breathe = 1 + Math.sin((frame / 22) + i) * 0.012;
        const float = Math.sin((frame / 30) + i) * 2;
        const opacity = interpolate(p, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const shiftY = interpolate(p, [0, 1], [40, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = interpolate(p, [0, 1], [0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateY(${shiftY}px) scale(${scale * breathe}) translateY(${float}px)`,
              textShadow: glow
                ? `0 0 22px ${theme.colors.primary}aa, 0 0 45px ${theme.colors.primary}55`
                : undefined,
              filter: glow ? "drop-shadow(0 0 14px rgba(0,128,64,0.35))" : undefined,
              whiteSpace: "pre-wrap",
              display: "inline-block",
            }}
          >
            {word}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Simple single-line text that glows and breathes, no entrance (for holds).
 */
export const GlowingLine: React.FC<{
  text: string;
  fontSize?: number;
  y?: number;
  color?: string;
  glow?: boolean;
}> = ({ text, fontSize = 44, y = 0, color = theme.colors.text, glow = true }) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 24) * 0.016;
  const float = Math.sin(frame / 28) * 2.5;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: "50%",
        transform: `translateX(-50%) scale(${breathe}) translateY(${float}px)`,
        textAlign: "center",
        fontFamily: theme.fonts.display,
        fontWeight: "800",
        fontSize,
        color,
        textShadow: glow
          ? `0 0 26px ${theme.colors.primary}aa, 0 0 52px ${theme.colors.primary}66`
          : undefined,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};
