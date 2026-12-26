import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { useScale } from "./scale";
import { COLOR, FONT, TYPE, SAFE, EASE } from "./theme";

const ez = (c: readonly [number, number, number, number]) =>
  Easing.bezier(c[0], c[1], c[2], c[3]);

/**
 * Explainer graphics.
 *
 * These exist to make an abstract claim visible: a hierarchy, a contrast, a
 * sequence, a trend. Each one is chosen because the script says something
 * that has that shape — never as decoration. A pyramid over a line that
 * isn't about levels is worse than no graphic at all.
 */

const useAlive = (durationInFrames: number, inF = 8, outF = 8) => {
  const frame = useCurrentFrame();
  return interpolate(
    frame,
    [0, inF, durationInFrames - outF, durationInFrames],
    [0, 1, 1, 0],
    { easing: ez(EASE.enter), extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
};

const Backdrop: React.FC<{ alive: number }> = ({ alive }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(180deg, rgba(10,10,10,0.90), rgba(10,10,10,0.95))",
      opacity: alive,
    }}
  />
);

const Kicker: React.FC<{ text: string; frame: number }> = ({ text, frame }) => {
  const k = useScale();
  const p = interpolate(frame, [2, 12], [0, 1], {
    easing: ez(EASE.enter),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        fontFamily: FONT.mono,
        fontWeight: 700,
        fontSize: TYPE.micro * k,
        letterSpacing: "0.24em",
        textTransform: "uppercase",
        color: COLOR.fire,
        textAlign: "center",
        opacity: p,
        marginBottom: 34,
      }}
    >
      {text}
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * Pyramid — for anything with levels: most people at the bottom, few at
 * the top. Builds bottom-up because that is how the viewer climbs it.
 * ------------------------------------------------------------------ */
export const Pyramid: React.FC<{
  kicker?: string;
  /** bottom level first */
  levels: { label: string; note?: string }[];
  durationInFrames: number;
}> = ({ kicker, levels, durationInFrames }) => {
  const k = useScale();
  const frame = useCurrentFrame();
  const alive = useAlive(durationInFrames);
  const n = levels.length;
  const maxW = 560;
  const minW = 220;
  const rowH = 96;

  return (
    <>
      <Backdrop alive={alive} />
      <div
        style={{
          position: "absolute",
          left: SAFE.x * k,
          right: SAFE.x * k,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: alive,
        }}
      >
        {kicker ? <Kicker text={kicker} frame={frame} /> : null}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {levels
            .map((lv, i) => ({ lv, i }))
            .reverse()
            .map(({ lv, i }) => {
              // top of the pyramid is the last item, so it is narrowest
              const t = n === 1 ? 0 : i / (n - 1);
              const w = maxW - (maxW - minW) * t;
              // builds from the bottom up: index 0 arrives first
              const start = 10 + i * 9;
              const p = interpolate(frame, [start, start + 16], [0, 1], {
                easing: ez(EASE.enter),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const isTop = i === n - 1;
              return (
                <div
                  key={i}
                  style={{
                    width: w,
                    height: rowH,
                    background: isTop ? COLOR.fire : "rgba(242,242,242,0.09)",
                    border: `2px solid ${isTop ? COLOR.fire : "rgba(242,242,242,0.3)"}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: p,
                    transform: `translateY(${(1 - p) * 26}px) scaleX(${0.86 + 0.14 * p})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontWeight: 900,
                      fontSize: TYPE.body * k * 0.78 * k,
                      letterSpacing: "-0.01em",
                      textTransform: "uppercase",
                      color: isTop ? "#fff" : COLOR.cream,
                      lineHeight: 1,
                    }}
                  >
                    {lv.label}
                  </div>
                  {lv.note ? (
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: FONT.mono,
                        fontSize: TYPE.micro * k * 0.84 * k,
                        letterSpacing: "0.1em",
                        color: isTop ? "rgba(255,255,255,0.85)" : COLOR.creamDim,
                      }}
                    >
                      {lv.note}
                    </div>
                  ) : null}
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ *
 * Versus — old way against new way. The left column is struck through
 * as the right one fills, so the contrast is watched, not read.
 * ------------------------------------------------------------------ */
export const Versus: React.FC<{
  kicker?: string;
  leftTitle: string;
  rightTitle: string;
  left: string[];
  right: string[];
  durationInFrames: number;
}> = ({ kicker, leftTitle, rightTitle, left, right, durationInFrames }) => {
  const k = useScale();
  const frame = useCurrentFrame();
  const alive = useAlive(durationInFrames);

  const col = (
    title: string,
    items: string[],
    isRight: boolean,
    delay: number,
  ) => (
    <div style={{ flex: 1 }}>
      <div
        style={{
          fontFamily: FONT.display,
          fontWeight: 900,
          fontSize: TYPE.body * k * 0.74 * k,
          textTransform: "uppercase",
          letterSpacing: "-0.01em",
          color: isRight ? COLOR.fire : COLOR.creamDim,
          borderBottom: `3px solid ${isRight ? COLOR.fire : "rgba(242,242,242,0.22)"}`,
          paddingBottom: 12,
          marginBottom: 18,
          opacity: interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {title}
      </div>
      {items.map((it, i) => {
        const start = delay + 8 + i * 7;
        const p = interpolate(frame, [start, start + 14], [0, 1], {
          easing: ez(EASE.enter),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        // the old column gets struck through once it has been read
        const strike = isRight
          ? 0
          : interpolate(frame, [start + 20, start + 32], [0, 1], {
              easing: ez(EASE.snap),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
        return (
          <div
            key={i}
            style={{
              position: "relative",
              fontFamily: FONT.body,
              fontWeight: 600,
              fontSize: TYPE.micro * k * 1.28 * k,
              lineHeight: 1.35,
              color: isRight ? COLOR.cream : COLOR.creamDim,
              marginBottom: 14,
              opacity: p,
              transform: `translateX(${(1 - p) * (isRight ? 20 : -20)}px)`,
            }}
          >
            {it}
            {strike > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "52%",
                  height: 2,
                  width: `${strike * 100}%`,
                  background: COLOR.no,
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <Backdrop alive={alive} />
      <div
        style={{
          position: "absolute",
          left: SAFE.x * k,
          right: SAFE.x * k,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: alive,
        }}
      >
        {kicker ? <Kicker text={kicker} frame={frame} /> : null}
        <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>
          {col(leftTitle, left, false, 8)}
          {col(rightTitle, right, true, 22)}
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ *
 * ProcessFlow — numbered steps joined by a line that draws between them,
 * so the sequence is felt as a sequence rather than a list.
 * ------------------------------------------------------------------ */
export const ProcessFlow: React.FC<{
  kicker?: string;
  steps: { label: string; note?: string }[];
  durationInFrames: number;
}> = ({ kicker, steps, durationInFrames }) => {
  const k = useScale();
  const frame = useCurrentFrame();
  const alive = useAlive(durationInFrames);
  const gap = 118;

  return (
    <>
      <Backdrop alive={alive} />
      <div
        style={{
          position: "absolute",
          left: SAFE.x * k,
          right: SAFE.x * k,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: alive,
        }}
      >
        {kicker ? <Kicker text={kicker} frame={frame} /> : null}
        <div style={{ position: "relative" }}>
          {steps.map((st, i) => {
            const start = 10 + i * 12;
            const p = interpolate(frame, [start, start + 15], [0, 1], {
              easing: ez(EASE.enter),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            // connector draws before the next node lands
            const linkP =
              i === steps.length - 1
                ? 0
                : interpolate(frame, [start + 9, start + 20], [0, 1], {
                    easing: ez(EASE.enter),
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
            return (
              <div key={i} style={{ position: "relative", height: gap }}>
                {linkP > 0 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 33,
                      top: 68,
                      width: 3,
                      height: (gap - 68) * linkP + 20,
                      background: COLOR.fire,
                      opacity: 0.75,
                    }}
                  />
                ) : null}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    opacity: p,
                    transform: `translateX(${(1 - p) * 26}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      flex: "none",
                      border: `3px solid ${COLOR.fire}`,
                      background: "rgba(255,68,35,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT.mono,
                      fontWeight: 700,
                      fontSize: TYPE.body * k * 0.66 * k,
                      color: COLOR.fire,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONT.display,
                        fontWeight: 900,
                        fontSize: TYPE.body * k * 0.8 * k,
                        textTransform: "uppercase",
                        letterSpacing: "-0.01em",
                        color: COLOR.cream,
                        lineHeight: 1.05,
                      }}
                    >
                      {st.label}
                    </div>
                    {st.note ? (
                      <div
                        style={{
                          marginTop: 5,
                          fontFamily: FONT.body,
                          fontSize: TYPE.micro * k * 1.1 * k,
                          color: COLOR.creamDim,
                        }}
                      >
                        {st.note}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ *
 * TrendLine — a curve that draws itself upward with a marker riding the
 * end of it. For any claim about growth over time.
 * ------------------------------------------------------------------ */
export const TrendLine: React.FC<{
  kicker?: string;
  caption: string;
  startLabel: string;
  endLabel: string;
  durationInFrames: number;
}> = ({ kicker, caption, startLabel, endLabel, durationInFrames }) => {
  const k = useScale();
  const frame = useCurrentFrame();
  const alive = useAlive(durationInFrames);

  const W = 552;
  const H = 300;
  const draw = interpolate(frame, [12, 46], [0, 1], {
    easing: ez(EASE.editorial),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // a rising curve: flat, then accelerating — the shape of the claim
  const pointAt = (t: number) => ({
    x: t * W,
    y: H - Math.pow(t, 2.1) * H * 0.92,
  });
  const path = Array.from({ length: 60 }, (_, i) => {
    const p = pointAt(i / 59);
    return `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join(" ");
  const head = pointAt(draw);
  const LEN = 1400;

  return (
    <>
      <Backdrop alive={alive} />
      <div
        style={{
          position: "absolute",
          left: SAFE.x * k,
          right: SAFE.x * k,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: alive,
        }}
      >
        {kicker ? <Kicker text={kicker} frame={frame} /> : null}
        <svg width={W} height={H + 30} style={{ overflow: "visible" }}>
          <line x1={0} y1={H} x2={W} y2={H} stroke="rgba(242,242,242,0.22)" strokeWidth={2} />
          <path
            d={path}
            fill="none"
            stroke={COLOR.fire}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={LEN}
            strokeDashoffset={LEN * (1 - draw)}
          />
          {draw > 0.02 ? (
            <circle
              cx={head.x}
              cy={head.y}
              r={13}
              fill={COLOR.fire}
              stroke="#0A0A0A"
              strokeWidth={4}
            />
          ) : null}
        </svg>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 12,
            fontFamily: FONT.mono,
            fontSize: TYPE.micro * k,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: COLOR.creamDim,
          }}
        >
          <span>{startLabel}</span>
          <span style={{ color: COLOR.fire }}>{endLabel}</span>
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: FONT.display,
            fontWeight: 900,
            fontSize: TYPE.body * k * 0.86 * k,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            color: COLOR.cream,
            textAlign: "center",
            opacity: interpolate(frame, [40, 54], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {caption}
        </div>
      </div>
    </>
  );
};
