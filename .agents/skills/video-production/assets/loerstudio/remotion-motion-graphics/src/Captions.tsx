import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import type { Caption } from "@remotion/captions";
import { useScale } from "./scale";
import { COLOR, FONT, TYPE, SAFE, EASE } from "./theme";

/**
 * Kinetic captions — the backbone of this style.
 *
 * Words are grouped into short phrases (2-4 words) so the eye reads a unit
 * instead of tracking a single word, and the word currently being spoken is
 * emphasised. Timing comes from real per-word timestamps, so the emphasis
 * lands on the syllable rather than near it.
 */

type Group = { words: Caption[]; startMs: number; endMs: number };

/**
 * Groups words into readable phrases. Breaks on punctuation and on a pause
 * longer than `gapMs`, because that is where the speaker actually breathed —
 * grouping by a fixed word count instead would cut across natural phrasing.
 */
export const groupCaptions = (
  captions: Caption[],
  maxWords = 3,
  gapMs = 340,
): Group[] => {
  const groups: Group[] = [];
  let cur: Caption[] = [];

  const flush = () => {
    if (cur.length === 0) return;
    groups.push({
      words: cur,
      startMs: cur[0].startMs,
      endMs: cur[cur.length - 1].endMs,
    });
    cur = [];
  };

  for (let i = 0; i < captions.length; i++) {
    const c = captions[i];
    cur.push(c);
    const next = captions[i + 1];
    const endsSentence = /[.,!?…]$/.test(c.text);
    const bigGap = next ? next.startMs - c.endMs > gapMs : true;
    if (cur.length >= maxWords || endsSentence || bigGap) flush();
  }
  flush();
  return groups;
};

export const KineticCaptions: React.FC<{
  captions: Caption[];
  /** words rendered in the accent colour wherever they appear */
  accent?: string[];
  bottom?: number;
  /**
   * Windows (in ms) where a full-frame graphic owns the screen and captions
   * must stand down. Without this the takeover text and the caption of the
   * same sentence render on top of each other.
   */
  suppress?: { fromMs: number; toMs: number }[];
  /**
   * Word-level corrections. Transcription is never perfect — it splits
   * numbers ("1" + ",3") and mangles loanwords. Fixing the text here keeps
   * the real timestamps intact, which is what the animation runs on.
   * An empty replacement drops the word.
   */
  fixes?: Record<string, string>;
}> = ({
  captions,
  accent = [],
  bottom,
  suppress = [],
  fixes = {},
}) => {
  const k = useScale();
  const bottomPx = bottom ?? SAFE.bottom * k;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = (frame / fps) * 1000;

  const corrected = React.useMemo(() => {
    if (Object.keys(fixes).length === 0) return captions;
    return captions
      .map((c) => {
        const key = c.text.trim();
        if (!(key in fixes)) return c;
        return { ...c, text: fixes[key] };
      })
      .filter((c) => c.text.trim().length > 0);
  }, [captions, fixes]);

  const groups = React.useMemo(() => groupCaptions(corrected), [corrected]);
  if (suppress.some((w) => nowMs >= w.fromMs && nowMs < w.toMs)) return null;

  const g = groups.find((x) => nowMs >= x.startMs && nowMs < x.endMs + 120);
  if (!g) return null;

  const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const accentSet = new Set(accent.map(norm));

  // the group itself rises in once; individual words then punch on their cue
  const groupIn = interpolate(
    nowMs,
    [g.startMs, g.startMs + 110],
    [0, 1],
    {
      easing: Easing.bezier(...EASE.enter),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.x * k,
        right: SAFE.x * k,
        bottom: bottomPx,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "flex-end",
        gap: 18 * k,
        opacity: groupIn,
        transform: `translateY(${(1 - groupIn) * 26}px)`,
      }}
    >
      {g.words.map((w, i) => {
        const isActive = nowMs >= w.startMs && nowMs < w.endMs;
        const isAccent = accentSet.has(norm(w.text));

        // each word pops as it is spoken, then settles back
        const pop = interpolate(
          nowMs,
          [w.startMs - 40, w.startMs + 70, w.startMs + 220],
          [0.92, 1.13, 1],
          {
            easing: Easing.bezier(...EASE.enter),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );

        // words not yet spoken sit back so the read order is obvious
        const spoken = nowMs >= w.startMs;

        return (
          <span
            key={i}
            style={{
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: TYPE.caption * k,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: isAccent ? COLOR.fire : COLOR.cream,
              opacity: spoken ? 1 : isAccent ? 0.72 : 0.4,
              transform: `scale(${pop})`,
              transformOrigin: "center bottom",
              display: "inline-block",
              textShadow: isActive
                ? `0 4px 30px rgba(0,0,0,0.9), 0 0 40px ${
                    isAccent ? "rgba(255,68,35,0.45)" : "rgba(0,0,0,0.6)"
                  }`
                : "0 4px 22px rgba(0,0,0,0.85)",
              WebkitTextStroke: isActive ? "1px rgba(0,0,0,0.28)" : undefined,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
