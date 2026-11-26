# Boishakhi Bazar Tahfizul Quran Madrasa Motion Graphics Video

Remotion motion graphics video — 1:1 square (1080x1080), 30fps, 78.52s.
Designed to run on GitHub Actions (free) — no local install needed.

## What it does

- Synced Bengali captions word-by-word with the SRT voiceover
- Brand green (`#008040`) and teal (`#60A0C0`) from your logo
- Glowing Bengali text that never sits still (breathes + floats)
- Moving background mesh (constantly drifting blobs)
- Logo breathes continuously; final contact card with name/address/phone
- 3-second tail after voiceover ends

## Project files

```
remotion_project/
├── package.json
├── remotion.config.ts
├── tsconfig.json
├── src/
│   ├── index.ts
│   ├── Root.tsx          # Composition wrapper (registers RemotionRoot)
│   ├── Main.tsx          # Master composition — timeline + captions
│   └── components/
│       ├── BgMesh.tsx
│       ├── Grade.tsx
│       ├── Grain.tsx
│       ├── Vignette.tsx
│       ├── StaggeredText.tsx
│       └── LogoAnimation.tsx   (LogoMark + ContactCard)
├── public/
│   ├── logo.jpg          # Your uploaded logo
│   └── voiceover.wav     # Your uploaded voiceover (75.52s)
└── .github/workflows/render.yml   # GitHub Actions render pipeline
```

## How to render on GitHub Actions (free)

1. Create a GitHub repository (public recommended).
2. Upload ALL files above into it — keep the same folder structure.
   - Make sure `.github/workflows/render.yml` is included.
   - Make sure `public/logo.jpg` and `public/voiceover.wav` are included.
3. Go to your repo → **Actions** tab → **"Render Madrasa Video"** → **Run workflow**.
4. Wait ~5–15 minutes. When done, click **Artifacts** → download `madrasa-video` → you get `video.mp4`.

## Brand & motion rules followed

- Never linear easing — every motion uses springs/beziers
- Entrances animate opacity + translateY + scale together
- Staggered words (4-frame offsets); nothing enters at once
- Exists faster than entrances
- 5-layer stack: bg mesh → assets → type → grade → grain+vignette
- Brand green appears on at most one hero element per frame
- Bengali font (`Noto Sans Bengali`) installed automatically in the workflow
- Voiceover at natural volume; contact card glows at the tail
