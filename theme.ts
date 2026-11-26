import { Easing } from "remotion";

export const theme = {
  colors: {
    // Brand colors from logo: green #008040 (hero), teal #60A0C0 (accent), light #E0E0E0 (base)
    bg: "#E0E0E0",           // base background
    primary: "#008040",      // hero color (green)
    accent: "#60A0C0",       // secondary color
    text: "#202020",         // dark text for contrast
    textDim: "#555555",      // dimmed text
    glow: "rgba(0,128,64,0.4)", // green glow
  },
  fonts: {
    display: "DejaVu Sans",  // system font with good Unicode support
    body: "DejaVu Sans",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),   // easeOutExpo - entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1), // easeInOutQuint - moves, Ken Burns
    in: Easing.bezier(0.7, 0, 0.84, 0),    // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
};