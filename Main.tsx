import React from "react";
import { Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BgMesh } from "./components/BgMesh";
import { Grade } from "./components/Grade";
import { Grain } from "./components/Grain";
import { Vignette } from "./components/Vignette";
import { StaggeredText } from "./components/StaggeredText";
import { LogoMark, ContactCard } from "./components/LogoAnimation";
import { theme } from "./theme";

/**
 * Master composition — Boishakhi Bazar Tahfizul Quran Madrasa.
 * 1080x1080 square @ 30fps. Voiceover = 75.52s, +3s tail = 2356 frames.
 *
 * Caption timeline is hard-synced to the SRT voiceover timestamps so each
 * Bengali line lands exactly when it is spoken.
 */

// Caption groups aligned to SRT voiceover (frame = seconds * 30)
const srtCaptions: { start: number; end: number; words: string[]; glow: boolean; size: number }[] = [
  { start: 0,   end: 68,   words: ["ভর্তি", "চলছে!", "ভর্তি", "চলছে!"],               glow: true,  size: 64 },
  { start: 78,  end: 224,  words: ["আপনার", "সন্তানের", "দ্বীনি", "শিক্ষা", "ও", "সুন্দর", "ভবিষ্যৎ", "গড়তে", "ভর্তি", "করুন"], glow: false, size: 44 },
  { start: 232, end: 312,  words: ["বৈশাখী", "বাজার", "তাহ্ফিজুল", "কুরআন", "মাদ্রাসায়।"], glow: true, size: 46 },
  { start: 327, end: 441,  words: ["হক্কানী", "উলামায়ে", "কেরামের", "অধীনে", "পরিচালিত", "আমাদের", "মাদ্রাসায়"], glow: false, size: 42 },
  { start: 442, end: 542,  words: ["দ্বীনি", "ও", "আধুনিক", "শিক্ষার", "সমন্বয়ে", "পাঠদান", "করা", "হয়।"], glow: false, size: 42 },
  { start: 560, end: 662,  words: ["এখানে", "রहे আছে", "নূরানী,", "নাজেরা", "ও", "হিফজুল", "কুরআন", "শিক্ষা।"], glow: false, size: 42 },
  { start: 666, end: 792,  words: ["অভিজ্ঞ", "ও", "প্রশিক্ষিত", "উস্তাদদের", "তত্ত্বাবধানে", "শিক্ষার্থীদের"], glow: false, size: 42 },
  { start: 793, end: 902,  words: ["শেখানো", "হয়", "তাজবীদসহ", "শুদ্ধ", "কুরআন", "তিলাওয়াত।"], glow: false, size: 42 },
  { start: 918, end: 1053, words: ["পাশাপাশি", "বাংলা,", "ইংরেজি", "ও", "সুন্দর", "হাতের", "লেখার", "প্রশিক্ষণ", "দেওয়া", "হয়।"], glow: false, size: 42 },
  { start: 1073, end: 1190, words: ["তা'লীমের", "সঙ্গে", "তরবিয়তের", "মাধ্যমে", "শেখানো", "হয়", "নামাজ,"], glow: false, size: 42 },
  { start: 1191, end: 1255, words: ["দৈনন্দিন", "দোয়া", "এবং", "আদব-আখলাক।"], glow: false, size: 42 },
  { start: 1275, end: 1367, words: ["পরিচ্ছন্ন", "ও", "মনোরম", "পরিবেশে", "প্রতিটি", "শিক্ষার্থীর", "প্রতি"], glow: false, size: 42 },
  { start: 1368, end: 1436, words: ["নেওয়া", "হয়", "বিশেষ", "যাত্ন।"], glow: false, size: 42 },
  { start: 1457, end: 1546, words: ["এতিম", "শিক্ষার্থীদের", "জন্য", "শিক্ষা", "সম্পূর্ণ", "ফ্রি", "এবং"], glow: false, size: 42 },
  { start: 1547, end: 1668, words: ["গরিব", "ও", "অসহায়", "শিক্ষার্থীদের", "জন্য", "রहे আছে", "বিশেষ", "ছাড়।"], glow: false, size: 42 },
  { start: 1689, end: 1805, words: ["ঠিকানা:", "বৈশাখী", "বাজার,", "নালিতাবাড়ী,", "শেরপুর।"], glow: true, size: 44 },
  { start: 1824, end: 1930, words: ["ভর্তির", "জন্য", "আজই", "যোগাযোগ", "করুন:"], glow: false, size: 44 },
  { start: 1931, end: 2067, words: ["০১৩২৯-৯৮১৬৩১।"], glow: true, size: 64 },
  { start: 2084, end: 2190, words: ["বৈশাখী", "বাজার", "তাহ্ফিজুল", "কুরআন", "মাদ্রাসা—"], glow: false, size: 46 },
  { start: 2191, end: 2255, words: ["কুরআনের", "আলোয়", "গড়ি", "সুন্দর", "ভবিষ্যৎ।"], glow: true, size: 48 },
];

const MAIN_END = 2255; // frame where voiceover ends (~75.18s)
const TAIL_END = 2355; // +3s tail

export const Main: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  // Find active caption line for this frame
  const active = srtCaptions.find((c) => frame >= c.start && frame <= c.end);

  return (
    <div
      style={{
        width: 1080,
        height: 1080,
        background: theme.colors.bg,
        position: "relative",
      }}
    >
      {/* Layer 1: Moving background mesh — never flat */}
      <BgMesh />

      {/* Layer 2: Assets — brand logo (breathing forever) */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      >
        <LogoMark size={300} />
      </div>

      {/* Layer 3: Graphics/type — Bengali captions */}
      {active && (
        <div
          style={{
            position: "absolute",
            top: "56%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "min(920px, 88vw)",
            pointerEvents: "none",
          }}
        >
          <StaggeredText
            words={active.words}
            delay={active.start}
            per={4}
            fontSize={active.size}
            glow={active.glow}
            color={theme.colors.text}
            maxWidth={920}
          />
        </div>
      )}

      {/* Layer 4: Color grade */}
      <Grade />

      {/* Layer 5: Grain + Vignette (topmost) */}
      <Grain />
      <Vignette />

      {/* Voiceover — natural volume */}
      <Audio src={staticFile("voiceover.wav")} volume={1} />

      {/* Contact card during the 3s tail after voiceover */}
      {frame >= MAIN_END && frame <= TAIL_END && (
        <ContactCard delay={MAIN_END} />
      )}
    </div>
  );
};

export const Madrasa: React.FC = () => {
  return (
    <div
      style={{
        width: 1080,
        height: 1080,
      }}
    >
      <Main />
    </div>
  );
};
