import React from "react";
import { useCurrentFrame, interpolate, spring, Img, staticFile, AbsoluteFill } from "remotion";
import { theme } from "../theme";

/**
 * Logo animation — never static. Scales in with bouncy spring + rotates slightly,
 * glows with brand color, keeps breathing forever. Phone number sits right below it.
 */
interface LogoAnimationProps {
  logoSrc: string;
  phone: string;
  showPhone?: boolean;
}

export const LogoAnimation: React.FC<LogoAnimationProps> = ({
  logoSrc,
  phone,
  showPhone = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = { fps: 30 };

  // Bouncy entrance scale + slight rotation
  const scale = spring({ frame: frame - 10, fps, config: theme.spring.bouncy });
  const rotate = interpolate(scale, [0, 1], [-8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(scale, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Idle breathing + slow float (never static)
  const breathe = 1 + Math.sin(frame / 26) * 0.018;
  const float = Math.sin(frame / 32) * 3;

  // Glow pulsing gently
  const glowAlpha = 0.35 + Math.sin(frame / 40) * 0.15;

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale * breathe}) rotate(${rotate}deg) translateY(${float}px)`,
        opacity,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(logoSrc)}
        style={{
          width: 620,
          height: 620,
          objectFit: "contain",
          filter: `drop-shadow(0 0 30px ${theme.colors.primary}${Math.round(glowAlpha * 255).toString(16).padStart(2, "0")})`,
        }}
      />
    </div>
  );
};

/**
 * Contact card shown at the very end — name, address, phone.
 * Glows, breathes, never static. Slides up smoothly.
 */
export const ContactCard: React.FC<{
  lines: string[];
  phone: string;
  delay?: number;
}> = ({ lines, phone, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = { fps: 30 };

  // Smooth slide-up entrance
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const opacity = interpolate(p, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shiftY = interpolate(p, [0, 1], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Breathing after entrance
  const breathe = 1 + Math.sin(frame / 24) * 0.015;
  const float = Math.sin(frame / 30) * 2;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 120,
        left: "50%",
        transform: `translateX(-50%) scale(${breathe}) translateY(${float}px) translateY(${shiftY}px)`,
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* Brand-colored pill behind for structure */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: theme.colors.primary,
          opacity: 0.10,
          borderRadius: 24,
          filter: "blur(24px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          background: "rgba(255,255,255,0.92)",
          borderRadius: 24,
          paddingX: 40,
          paddingY: 32,
          boxShadow: `0 0 40px ${theme.colors.primary}44`,
          border: `1px solid ${theme.colors.primary}55`,
          textAlign: "center",
          minWidth: 700,
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: "800",
              fontSize: 34,
              lineHeight: 1.35,
              color: theme.colors.text,
              marginBottom: i === lines.length - 1 ? 0 : 10,
              textShadow: `0 0 14px ${theme.colors.primary}77`,
            }}
          >
            {line}
          </div>
        ))}
        {/* Phone number — biggest, brightest, hero color + glow */}
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: "900",
            fontSize: 52,
            lineHeight: 1.2,
            color: theme.colors.primary,
            marginTop: 14,
            textShadow: `0 0 24px ${theme.colors.primary}cc, 0 0 48px ${theme.colors.primary}66`,
            filter: `drop-shadow(0 0 12px ${theme.colors.primary}88)`,
          }}
        >
          {phone}
        </div>
      </div>
    </div>
  );
};
