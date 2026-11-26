import { Easing } from "remotion";

export const theme = {
  colors: {
    // Brand colors from the logo: green (hero), teal (accent)
    bg: "#E0E0E0",           // base background
    primary: "#008040",      // hero color (brand green)
    accent: "#60A0C0",       // secondary (brand teal-blue)
    text: "#202020",         // dark text for contrast
    textDim: "#555555",
    glow: "rgba(0,128,64,0.4)",
  },
  fonts: {
    // Bengali MUST come first. Noto Sans Bengali is installed in the
    // GitHub Actions workflow (fonts-beng / fonts-noto-core).
    display: '"Noto Sans Bengali", "Lohit Bengali", "DejaVu Sans", sans-serif',
    body: '"Noto Sans Bengali", "Lohit Bengali", "DejaVu Sans", sans-serif',
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
};
