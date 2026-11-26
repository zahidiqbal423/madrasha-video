import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from "remotion";
import { theme } from "../theme";

/**
 * Persistent brand logo mark. Bouncy entrance, then breathes + floats forever.
 * Brand-green glow pulses gently. Never static.
 */
export const LogoMark: React.FC<{ size?: number }> = ({ size = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({ frame: frame - 6, fps, config: theme.spring.bouncy });
  const opacity = interpolate(p, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scaleIn = interpolate(p, [0, 1], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotIn = interpolate(p, [0, 1], [-6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const breathe = 1 + Math.sin(frame / 24) * 0.016;
  const float = Math.sin(frame / 30) * 3;
  const glowA = 0.30 + Math.sin(frame / 38) * 0.14;
  const glowHex = Math.round(glowA * 255)
    .toString(16)
    .padStart(2, "0");

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scaleIn * breathe}) rotate(${rotIn}deg) translateY(${float}px)`,
        lineHeight: 0,
      }}
    >
      <Img
        src={staticFile("logo.jpg")}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          filter: `drop-shadow(0 6px 26px ${theme.colors.primary}${glowHex})`,
        }}
      />
    </div>
  );
};

/**
 * Final contact card. Slides up smoothly, glows, keeps breathing.
 */
export const ContactCard: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const opacity = interpolate(p, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shiftY = interpolate(p, [0, 1], [70, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scaleIn = interpolate(p, [0, 1], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const breathe = 1 + Math.sin(frame / 22) * 0.012;
  const float = Math.sin(frame / 28) * 2;

  const rows: { label: string; value: string; big?: boolean }[] = [
    { label: "", value: "বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসা" },
    { label: "ঠিকানা", value: "বৈশাখী বাজার, নালিতাবাড়ী, শেরপুর" },
    { label: "ফোন", value: "০১৩২৯-৯৮১৬৩১", big: true },
  ];

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${shiftY}px) scale(${scaleIn * breathe}) translateY(${float}px)`,
        background: "rgba(255,255,255,0.94)",
        borderRadius: 28,
        border: `2px solid ${theme.colors.primary}66`,
        boxShadow: `0 0 46px ${theme.colors.primary}55, 0 18px 50px rgba(0,0,0,0.16)`,
        padding: "38px 52px",
        minWidth: 720,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        fontFamily: theme.fonts.display,
      }}
    >
      {rows.map((r, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          {r.label ? (
            <span
              style={{
                fontSize: 24,
                fontWeight: 400,
                color: theme.colors.textDim,
              }}
            >
              {r.label}
            </span>
          ) : null}
          <span
            style={{
              fontSize: r.big ? 62 : 34,
              fontWeight: r.big ? 900 : 800,
              color: r.big ? theme.colors.primary : theme.colors.text,
              letterSpacing: r.big ? "0.02em" : "-0.01em",
              textShadow: r.big
                ? `0 0 26px ${theme.colors.primary}bb, 0 0 52px ${theme.colors.primary}55`
                : undefined,
            }}
          >
            {r.value}
          </span>
        </div>
      ))}
    </div>
  );
};
