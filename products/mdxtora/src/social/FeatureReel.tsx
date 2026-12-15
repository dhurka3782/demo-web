import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, display, inter, type Accent } from "../brand";
import { Background } from "../scenes/Background";
import { clamp, usePop, useSceneFade } from "../scenes/fade";
import { glass, grad, QrSvg } from "../scenes/ui";
import { BrowserFrame, IconMail, IconSend } from "./Mock";
import { ACCENTS, CTA } from "./Slides";
import { tamil } from "./fonts";
import content from "./content.json";

export const REEL = { fps: 30, width: 1080, height: 1920 } as const;

type Feature = { t: string; b: string; code?: string };
export type ReelData = { id: string; accent: string; logo: string; name: string; hook: string[]; tamil: string; features: Feature[]; url: string; shots: string[] };
export const reels = content.reels as unknown as ReelData[];

const HOOK = 96;
const FEAT = 66;
const TRY = 78;
const OUTRO = 156;
export const reelFrames = (r: ReelData) => HOOK + FEAT * r.features.length + TRY + OUTRO;

const web = ACCENTS.web;
const gradText = (a: Accent): CSSProperties => ({ backgroundImage: grad(a), WebkitBackgroundClip: "text", color: "transparent" });
const mono = "Consolas, 'Courier New', monospace";
const fitSize = (text: string, max: number, width = 940) => Math.max(64, Math.min(max, Math.floor(width / (Math.max(...text.split("\n").map((l) => l.length)) * 0.56))));

const Pop = ({ delay, children, style }: { delay: number; children: ReactNode; style?: CSSProperties }) => {
  const p = usePop(delay, 14);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 70}px) scale(${0.92 + 0.08 * p})`, ...style }}>{children}</div>;
};

/** Content area inside Instagram's safe zone (top ~250px and bottom ~340px are covered by UI). */
const Beat = ({ from, dur, children, top = 330 }: { from: number; dur: number; children: ReactNode; top?: number }) => (
  <Sequence from={from} durationInFrames={dur}>
    <BeatInner top={top}>{children}</BeatInner>
  </Sequence>
);
const BeatInner = ({ children, top }: { children: ReactNode; top: number }) => {
  const f = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const inn = Easing.out(Easing.cubic)(interpolate(f, [0, 14], [0, 1], clamp));
  const out = Easing.in(Easing.cubic)(interpolate(f, [d - 9, d], [0, 1], clamp));
  const o = inn * (1 - out);
  const x = (1 - inn) * 170 - out * 150;
  const blur = (1 - inn) * 16 + out * 10;
  return (
    <AbsoluteFill style={{ opacity: o, transform: `translateX(${x}px) scale(${0.93 + 0.07 * inn - out * 0.04})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, padding: `${top}px 70px 360px`, justifyContent: "center", alignItems: "center" }}>
      {children}
    </AbsoluteFill>
  );
};

/** Bar-synced FX: a ring + flash on every beat change, plus drifting particles. Music is 109.09 BPM, so one bar = FEAT frames. */
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const FX = ({ accent }: { accent: Accent }) => {
  const f = useCurrentFrame();
  const t = f >= HOOK ? (f - HOOK) % FEAT : f;
  const ring = interpolate(t, [0, 26], [0, 1], clamp);
  const eased = Easing.out(Easing.cubic)(ring);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, k) => {
        const speed = 0.5 + rnd(k + 1) * 1.4;
        const y = (((rnd(k + 40) * 2400 - f * speed * 2.2) % 2400) + 2400) % 2400 - 240;
        const size = 6 + rnd(k + 80) * 16;
        return <div key={k} style={{ position: "absolute", left: rnd(k + 5) * 1080 + Math.sin(f / 30 + k) * 24, top: y, width: size, height: size, borderRadius: size, background: k % 3 === 0 ? colors.gold : accent.a, opacity: 0.1 + rnd(k + 9) * 0.3, filter: size > 14 ? "blur(2px)" : undefined }} />;
      })}
      <div style={{ position: "absolute", left: 540 - 900 * eased, top: 960 - 900 * eased, width: 1800 * eased, height: 1800 * eased, borderRadius: "50%", border: `5px solid ${accent.a}`, opacity: (1 - ring) * 0.5 }} />
      <AbsoluteFill style={{ background: `radial-gradient(700px circle at 50% 50%, ${accent.b}55, transparent 70%)`, opacity: interpolate(t, [0, 3, 14], [0, 0.55, 0], clamp) }} />
    </AbsoluteFill>
  );
};

/** Slides a line of text up out of a mask. */
const Line = ({ children, delay, size, accent }: { children: ReactNode; delay: number; size: number; accent?: Accent }) => {
  const p = usePop(delay, 16);
  return (
    <div style={{ overflow: "hidden", padding: "0 8px 10px" }}>
      <div style={{ transform: `translateY(${(1 - p) * 120}%) rotate(${(1 - p) * 4}deg)`, transformOrigin: "left bottom" }}>
        <Big size={size} accent={accent}>{children}</Big>
      </div>
    </div>
  );
};

const Big = ({ children, size, accent, style }: { children: ReactNode; size: number; accent?: Accent; style?: CSSProperties }) => (
  <div style={{ fontFamily: display, fontSize: size, lineHeight: 1.04, textAlign: "center", whiteSpace: "pre-line", color: "#fff", letterSpacing: -1, ...(accent ? gradText(accent) : {}), ...style }}>{children}</div>
);
const Ta = ({ children, size = 48 }: { children: ReactNode; size?: number }) => (
  <div style={{ fontFamily: tamil, fontWeight: 700, fontSize: size, lineHeight: 1.45, textAlign: "center", color: colors.gold }}>{children}</div>
);

const Tag = ({ r }: { r: ReelData }) => (
  <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", ...glass, borderRadius: 999, background: "rgba(255,255,255,0.09)" }}>
      <Img src={staticFile(r.logo)} style={{ width: 58, height: 58, borderRadius: 16 }} />
      <div style={{ fontFamily: display, fontSize: 42, color: "#fff" }}>{r.name}</div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: colors.gold }}>MDXTORA</div>
    </div>
  </div>
);

/** Soft blurred product screenshot behind a feature card, drifting slowly. */
const BackShot = ({ src, accent }: { src: string; accent: Accent }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.09, transform: `scale(${1.35 + f * 0.0015}) translateY(${-f * 0.6}px)`, filter: "blur(10px)" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${accent.a}33, transparent)` }} />
    </AbsoluteFill>
  );
};

const FeatureBeat = ({ f, i, n, accent, shot }: { f: Feature; i: number; n: number; accent: Accent; shot: string }) => {
  const fr = useCurrentFrame();
  const beat = (fr % 16.5) / 16.5;
  const pulse = 1 + 0.012 * Math.exp(-beat * 6);
  const sweep = interpolate(fr, [8, 40], [-30, 130], clamp);
  return (
  <>
    <BackShot src={shot} accent={accent} />
    <div style={{ ...glass, position: "relative", overflow: "hidden", transform: `scale(${pulse}) translateY(${Math.sin(fr / 20) * 6}px)`, borderRadius: 60, padding: "64px 56px", width: 940, background: "rgba(14,16,32,0.72)", boxShadow: `0 40px 140px ${accent.a}44`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Pop delay={0} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 30 }}>
        <div style={{ width: 112, height: 112, borderRadius: 112, background: grad(accent), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 56, color: "#10131f" }}>{String(i + 1).padStart(2, "0")}</div>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: colors.muted }}>OF {String(n).padStart(2, "0")}</div>
      </Pop>
      {f.t.split("\n").map((ln, k) => <Line key={k} delay={3 + k * 3} size={fitSize(f.t, 128, 820)} accent={accent}>{ln}</Line>)}
      <Pop delay={10} style={{ marginTop: 26 }}>
        <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 46, lineHeight: 1.3, color: "#fff", textAlign: "center", opacity: 0.92 }}>{f.b}</div>
      </Pop>
      {f.code ? (
        <Pop delay={16} style={{ marginTop: 36, alignSelf: "stretch", borderRadius: 26, overflow: "hidden", background: "#0A0C16", border: "2px solid rgba(255,255,255,0.14)" }}>
          <div style={{ display: "flex", gap: 9, padding: "14px 22px", background: "rgba(255,255,255,0.06)" }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 14, background: c }} />)}
          </div>
          <pre style={{ margin: 0, padding: "22px 28px 26px", fontFamily: mono, fontSize: 34, lineHeight: 1.45, color: "#E6EAF5", whiteSpace: "pre-wrap" }}>{f.code}</pre>
        </Pop>
      ) : null}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, transparent ${sweep - 14}%, rgba(255,255,255,0.13) ${sweep}%, transparent ${sweep + 14}%)`, pointerEvents: "none" }} />
    </div>
  </>
  );
};

const Music = ({ frames }: { frames: number }) => (
  <Audio src={staticFile("music-reel.wav")} volume={(f) => interpolate(f, [0, 8, frames - 40, frames], [0, 0.95, 0.95, 0], clamp)} />
);

const HookVisual = ({ r, accent }: { r: ReelData; accent: Accent }) => {
  const f = useCurrentFrame();
  const p = usePop(24, 15);
  const float = Math.sin(f / 18) * 10;
  if (r.shots.length > 1) {
    return (
      <div style={{ display: "flex", gap: 24, alignItems: "center", marginTop: 60 }}>
        {["logo-qrinst.png", "logo-faviqo.png", "logo-wayvert.png"].map((l, i) => (
          <Img key={l} src={staticFile(l)} style={{ width: 270, height: 270, borderRadius: 64, opacity: p, transform: `translateY(${(1 - p) * 120 + (i === 1 ? -40 : 0) + float * (i === 1 ? -1 : 1)}px)`, filter: `drop-shadow(0 30px 60px ${accent.a}88)` }} />
        ))}
      </div>
    );
  }
  return (
    <div style={{ marginTop: 40, opacity: p, transform: `translateY(${(1 - p) * 160 + float}px) perspective(1800px) rotateX(5deg) rotateZ(-2deg)` }}>
      <BrowserFrame src={r.shots[0]} url={r.url} width={900} accent={accent} />
    </div>
  );
};

export const FeatureReel = ({ r }: { r: ReelData }) => {
  const accent = ACCENTS[r.accent];
  const n = r.features.length;
  const total = reelFrames(r);
  const frame = useCurrentFrame();
  const showTag = frame >= HOOK && frame < HOOK + FEAT * n;
  return (
    <AbsoluteFill>
      <Background fixed={[accent.a, accent.b]} />
      <Music frames={total} />
      <FX accent={accent} />

      <Beat from={0} dur={HOOK} top={290}>
        <Pop delay={0} style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: colors.gold, marginBottom: 22 }}>{r.name === "MDXTORA" ? "SOFTWARE STUDIO" : `${r.name.toUpperCase()} · BY MDXTORA`}</Pop>
        <Line delay={4} size={fitSize(r.hook[0], 160)}>{r.hook[0]}</Line>
        <Line delay={12} size={fitSize(r.hook[1], 160)} accent={accent}>{r.hook[1]}</Line>
        <Pop delay={30} style={{ marginTop: 26 }}><Ta>{r.tamil}</Ta></Pop>
        <HookVisual r={r} accent={accent} />
      </Beat>

      {r.features.map((f, i) => (
        <Beat key={f.t} from={HOOK + i * FEAT} dur={FEAT} top={420}>
          <FeatureBeat f={f} i={i} n={n} accent={accent} shot={r.shots[i % r.shots.length]} />
        </Beat>
      ))}

      {showTag ? <Tag r={r} /> : null}

      <Beat from={HOOK + FEAT * n} dur={TRY}>
        <Pop delay={0}><Big size={124}>Try it free.</Big></Pop>
        <Pop delay={8} style={{ marginTop: 14 }}><Big size={64} accent={accent}>No pressure to pay.</Big></Pop>
        <Pop delay={18} style={{ marginTop: 44, padding: 26, borderRadius: 44, background: "#fff", boxShadow: `0 30px 120px ${accent.a}88` }}>
          <QrSvg text={`https://${r.url}`} size={320} fg="#0B0B1A" bg="#fff" />
        </Pop>
        <Pop delay={26} style={{ marginTop: 34 }}><Big size={fitSize(r.url, 66)} accent={accent}>{r.url}</Big></Pop>
      </Beat>

      <Beat from={HOOK + FEAT * n + TRY} dur={OUTRO}>
        <Pop delay={0} style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: colors.gold, marginBottom: 24 }}>WORK WITH US</Pop>
        <Line delay={4} size={116} accent={web}>{CTA.title}</Line>
        <Pop delay={14} style={{ marginTop: 30 }}>
          <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 44, lineHeight: 1.35, color: colors.muted, textAlign: "center" }}>{CTA.sub}</div>
        </Pop>
        <Pop delay={22} style={{ marginTop: 26 }}><Ta size={42}>{CTA.tamil}</Ta></Pop>
        <Pop delay={32} style={{ marginTop: 44, ...glass, borderRadius: 40, padding: "34px 44px", background: "rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: inter, fontWeight: 800, fontSize: 44, color: "#10131f", padding: "20px 50px", borderRadius: 999, background: grad(web) }}>
            <IconSend size={42} /> Send us a DM
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <IconMail size={44} />
            <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 44, color: "#fff" }}>{CTA.email}</div>
          </div>
        </Pop>
      </Beat>
    </AbsoluteFill>
  );
};
