import React from "react";
import { useCurrentFrame, interpolate, Easing, AbsoluteFill } from "remotion";
import { EASE } from "./theme";

const ez = (c: readonly [number, number, number, number]) =>
  Easing.bezier(c[0], c[1], c[2], c[3]);

export type PunchBeat = {
  /** frame at which the camera snaps to this scale */
  at: number;
  scale: number;
};

/**
 * Punch-in camera.
 *
 * A continuous slow zoom reads as drift and the viewer stops noticing it.
 * Snapping to a new scale on a spoken beat reads as an edit decision — this
 * is what gives talking-head footage its rhythm without cutting the footage
 * itself, which the template must never do.
 */
export const PunchCamera: React.FC<{
  beats: PunchBeat[];
  children: React.ReactNode;
}> = ({ beats, children }) => {
  const frame = useCurrentFrame();

  const sorted = [...beats].sort((a, b) => a.at - b.at);
  let scale = sorted[0]?.scale ?? 1;

  for (let i = 0; i < sorted.length; i++) {
    const b = sorted[i];
    if (frame < b.at) break;
    const prev = sorted[i - 1]?.scale ?? b.scale;
    // short, sharp move onto the beat — then hold, no drifting
    scale = interpolate(frame, [b.at, b.at + 7], [prev, b.scale], {
      easing: ez(EASE.snap),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cinematic finish: vignette plus a slight lift in contrast at the edges. */
export const Grade: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, transparent 42%, rgba(0,0,0,0.55) 100%)",
        pointerEvents: "none",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.34) 0%, transparent 22%, transparent 62%, rgba(0,0,0,0.62) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);
