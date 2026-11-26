import React from "react";
import { useVideoConfig, Audio, Sequence, Img, staticFile, useCurrentFrame } from "remotion";
import { BgMesh } from "./components/BgMesh";
import { Grade } from "./components/Grade";
import { Grain } from "./components/Grain";
import { Vignette } from "./components/Vignette";
import { StaggeredText } from "./components/StaggeredText";
import { LogoAnimation, ContactCard } from "./components/LogoAnimation";
import { theme } from "./theme";

/**
 * Master composition for Boishakhi Bazar Tahfizul Quran Madrasa.
 * Duration: 2356 frames @ 30fps = 78.52s (75.52s voiceover + 3s tail).
 * Square 1080x1080.
 *
 * Scene map aligned with SRT voiceover timestamps:
 *  0.00–2.28s   (frames   0– 68)   Hook: "ভর্তি চলছে! ভর্তি চলছে!"
 *  2.59–7.47s   (frames  78–224)   আপনার সন্তানের দ্বীনি শিক্ষা ও সুন্দর ভবিষ্যৎ গড়তে ভর্তি করুন
 *  7.72–10.40s  (frames 232–312)   বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসায়।
 * 10.91–14.70s  (frames 327–441)   হক্কানী উলামায়ে কেরামের অধীনে পরিচালিত আমাদের মাদ্রাসায়
 * 14.71–18.05s  (frames 442–542)   দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে পাঠদান করা হয়।
 * 18.68–22.17s  (frames 560–665)   এখানে রয়েছে নূরানী, নাজেরা ও হিফজুল কুরআন শিক্ষা।
 * 22.18–30.05s  (frames 666–902)   অভিজ্ঞ ও প্রশিক্ষিত উস্তাদদের তত্ত্বাবধানে শিক্ষার্থীদের শেখানো হয় তাজবীদসহ শুদ্ধ কুরআন তিলাওয়াত।
 * 30.61–35.09s  (frames 918–1053)  পাশাপাশি বাংলা, ইংরেজি ও সুন্দর হাতের লেখার প্রশিক্ষণ দেওয়া হয়।
 * 35.78–39.66s  (frames 1073–1190)তা'লীমের সঙ্গে তরবিয়তের মাধ্যমে শেখানো হয় নামাজ,
 * 39.67–41.82s  (frames 1191–1255)দৈনন্দিন দোয়া এবং আদব-আখলাক।
 * 42.50–45.56s  (frames 1275–1367)পরিচ্ছন্ন ও মনোরম পরিবেশে প্রতিটি শিক্ষার্থীর প্রতি
 * 45.57–47.85s  (frames 1368–1436)নেওয়া হয় বিশেষ যত্ন।
 * 48.58–51.56s  (frames 1457–1667? )এতিম শিক্ষার্থীদের জন্য শিক্ষা সম্পূর্ণ ফ্রি এবং গরিব
 * 51.57–55.61s  (frames 1547–1668)ও অসহায় শিক্ষার্থীদের জন্য রয়েছে বিশেষ ছাড়।
 * 56.29–60.15s  (frames 1689–1805)ঠিকানা: বৈশাখী বাজার, নালিতাবাড়ী, শেরপুর।
 * 60.79–64.36s  (frames 1824–1931)ভর্তির জন্য আজই যোগাযোগ করুন:
 * 64.37–68.89s  (frames 1931–2067)০১৩২৭-৯৮১৬৩১।
 * 69.45–71.70s  (frames 2084–2151)বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসা—
 * 71.71–75.18s  (frames 2152–2255)কুরআনের আলোয় গড়ি সুন্দর ভবিষ্যৎ।
 * 75.18–78.52s  (frames 2255–2356) 3s tail + Contact card
 */

const AUDIO_DURATION_FRAMES = Math.round(75.52 * 30); // 2265
const TAIL_FRAMES = 90; // 3s
const TOTAL_FRAMES = AUDIO_DURATION_FRAMES + TAIL_FRAMES; // 2355 (Root says 2356)

// Caption groups (Bengali) with start frame and end frame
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
  { start: 1931, end: 2067, words: ["০১৩২৭-৯৮১৬৩১।"], glow: true, size: 64 },
  { start: 2084, end: 2190, words: ["বৈশাখী", "বাজার", "তাহ্ফিজুল", "কুরআন", "মাদ্রাসা—"], glow: false, size: 46 },
  { start: 2191, end: 2255, words: ["কুরআনের", "আলোয়", "গড়ি", "সুন্দর", "ভবিষ্যৎ।"], glow: true, size: 48 },
];

export const Main: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  // Determine which caption is active
  const active = srtCaptions.find((c) => frame >= c.start && frame <= c.end);

  return (
    <div style={{ width: 1080, height: 1080, position: "relative", background: theme.colors.bg }}>
      {/* 5-layer stack per Remotion skill rules --- */}
      {/* Layer 1: Background mesh (moving, never flat) */}
      <BgMesh />

      {/* Layer 2: Assets — Logo (always present, breathing) */}
      <LogoAnimation logoSrc="logo.jpg" phone="+88 01329-981631" showPhone={false} />

      {/* Layer 3: Graphics/type — Captions */}
      {active && (
        <StaggeredText
          words={active.words}
          delay={active.start}
          per={3}
          fontSize={active.size}
          glow={active.glow}
          color={theme.colors.text}
          y={420}
          maxWidth={960}
        />
      )}

      {/* Layer 4: Color grade */}
      <Grade />

      {/* Layer 5: Grain + Vignette (topmost) */}
      <Grain />
      <Vignette />

      {/* Audio — voiceover at natural volume */}
      <Audio src={staticFile("voiceover.wav")} volume={1} from={0} />

      {/* Contact card at the very end during the 3s tail */}
      {frame >= 2255 && frame <= 2355 && (
        <ContactCard
          lines=["বৈশাখী বাজার তাহ্ফিজুল কুরআন মাদ্রাসা", "ঠিকানা: বৈশাখী বাজার, নালিতাবাড়ী, শেরপুর", "ভর্তির জন্য আজই যোগাযোগ করুন"]
          phone="+88 01329-981631"
          delay={2255}
        />
      )}
    </div>
  );
};