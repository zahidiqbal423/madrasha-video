# Boishakhi Bazar Tahfizul Quran Madrasa Motion Graphics Video

This is a Remotion motion graphics video project for the Boishakhi Bazar Tahfizul Quran Madrasa. The video is designed as a 1:1 square (1080x1080) for Reels/Shorts platforms.

## Project Structure

```
src/
├── theme.ts          # Color palette and font system
├── index.ts          # Root entry point
├── Madrasa.tsx       # Main composition (1:1 square, 2356 frames)
├── Root.tsx          # Composition wrapper
└── components/
    ├── BgMesh.tsx    # Moving background with brand colors
    ├── Grade.tsx     # Color grading overlay
    ├── Grain.tsx     # Procedural film grain
    ├── Vignette.tsx  # Vignette effect (top layer)
    ├── StaggeredText.tsx  # Word-by-word animated captions
    ├── LogoAnimation.tsx  # Animated logo with breathing effect
    └── ContactCard.tsx     # Final contact card with glow
```

## Color Palette (Brand Colors)

- **Hero Color (Green):** `#008040` - Used for logo glow, hero text, and one element per frame
- **Accent Color (Teal):** `#60A0C0` - Used for secondary elements
- **Base:** `#E0E0E0` - Light background
- **Text:** `#202020` - Dark text for contrast

## Font System

- **Display Font:** `DejaVu Sans` (system font with excellent Unicode support for Bengali)
- **Weight:** 800 (Bold) for hero text, 400 for body

## Scene Timeline

| Time | Frames | Content |
|------|--------|---------|
| 0.00-2.28s | 0-68 | Hook: "ভর্তি চলছে! ভর্তি চলছে!" (animated) |
| 2.59-7.47s | 78-224 | "আপনার সন্তানের দ্বীনি শিক্ষা ও সুন্দর ভবিষ্যৎ গড়তে ভর্তি করুন" |
| 7.72-10.40s | 232-312 | "বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসায়।" |
| 10.91-18.05s | 327-542 | "হক্কানী উলামায়ে কেরামের অধীনে পরিচালিত আমাদের মাদ্রাসায়..." |
| 18.68-22.77s | 560-683 | "এখানে রয়েছে নূরানী, নাজেরা ও হিফজুল কুরআন শিক্ষা।" |
| 23.44-30.05s | 703-902 | "অভিজ্ঞ ও প্রশিক্ষিত উস্তাদদের তত্ত্বাবধানে শিক্ষার্থীদের শেখানো হয় তাজবীদসহ শুদ্ধ কুরআন তিলাওয়াত।" |
| 30.61-35.09s | 918-1053 | "পাশাপাশি বাংলা, ইংরেজি ও সুন্দর হাতের লেখার প্রশিক্ষণ দেওয়া হয়।" |
| 35.78-41.82s | 1073-1255 | "তা'লীমের সঙ্গে তরবিয়তের মাধ্যমে নামাজ, দৈনন্দিন দোয়া এবং আদব-আখলাক।" |
| 42.50-47.85s | 1275-1436 | "পরিচ্ছন্ন ও মনোরম পরিবেশে প্রতিটি শিক্ষার্থীর প্রতি নিয়োয়া হয় বিশেষ যত্ন।" |
| 48.58-55.61s | 1457-1668 | "এতিম শিক্ষার্থীদের জন্য শিক্ষা সম্পূর্ণ ফ্রি এবং গরিব ও অসহায় শিক্ষার্থীদের জন্য রয়েছে বিশেষ ছাড়।" |
| 56.29-60.15s | 1689-1805 | "ঠিকানা: বৈশাখী বাজার, নালিতাবাড়ী, শেরপুর।" |
| 60.79-64.36s | 1824-1931 | "ভর্তির জন্য আজই যোগাযোগ করুন:" |
| 64.37-68.89s | 1931-2067 | "০১৩২৭-৯৮১৬৩১।" |
| 69.45-71.70s | 2084-2151 | "বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসা—" |
| 71.71-75.18s | 2152-2255 | "কুরআনের আলোয় গড়ি সুন্দর ভবিষ্যৎ।" |
| 75.18-78.52s | 2255-2356 | 3s tail + Contact card animation |

## How to Run

1. Install dependencies (requires Node.js, npm, and ffmpeg):
```bash
npm install
```

2. Render the video:
```bash
npx remotion render src/index.ts Madrasa out/video.mp4 --codec h264 --crf 16
```

3. Extract frames for verification (optional):
```bash
for f in 15 45 90 150 225; do
  npx remotion still src/index.ts Madrasa out/check_$f.png --frame $f --overwrite
done
```

## Audio Requirements

- **Voiceover File:** `voiceover.wav` (must be in `public/` directory)
- **Duration:** 75.52 seconds (24kHz mono)
- **Format:** PCM S16LE WAV

## Branding Requirements

- **Logo:** Must be placed in `public/logo.jpg` (1280x1279 as shown in sample)
- **Colors:** Must use brand green `#008040` and teal `#60A0C0` as specified
- **Fonts:** Must use DejaVu Sans or another system font with Bengali support
- **Motion:** All elements must move with spring physics, never linear easing

## Design Rules (Must Follow)

- ✅ Never use linear interpolation - all motion uses spring/easing curves
- ✅ Entrances animate 2-3 properties together (opacity + translateY + scale)
- ✅ Stagger all elements (3-6 frame offsets)
- ✅ Exits are faster than entrances (~10 frames vs ~20)
- ✅ 5-layer stack: background mesh → assets → graphics/type → color grade → grain+vignette
- ✅ Every still has Ken Burns (slow scale + pan)
- ✅ Idle elements breathe (sin-wave micro-motion)
- ✅ All timing derives from fps via useVideoConfig()
- ✅ One theme object at top - never inline colors/easings in components
- ✅ Render, extract frames, visually inspect, fix, re-render (mandatory verification)

## Notes

- The video is 1:1 square (1080x1080) for Instagram Reels/YouTube Shorts
- All Bengali text uses DejaVu Sans which supports Bengali Unicode
- The 3-second tail after voiceover ends contains the contact card
- The logo breathes continuously and never becomes static
- The phone number glows with the brand green color
- Background moves with slow sine/cosine motion (never flat)