import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { colors, display, inter, type Accent } from "../brand";
import { glass, grad, QrSvg } from "../scenes/ui";
import { tamil } from "./fonts";
import { BrowserFrame, IconArrow, IconMail, IconSend, WebMock } from "./Mock";
import content from "./content.json";

export const POST = { width: 1080, height: 1350 } as const;

export const ACCENTS: Record<string, Accent> = {
  qr: colors.qr,
  fav: colors.fav,
  way: colors.way,
  web: { a: "#F5C76B", b: "#FF8A3D" },
};

export type Slide =
  | { k: "cover"; eyebrow: string; title: string; tamil?: string; sub?: string; logo?: string; shot?: string; url?: string; logos?: string[]; mock?: boolean }
  | { k: "list"; eyebrow: string; title: string; items: { t: string; b?: string }[]; note?: string }
  | { k: "chips"; eyebrow: string; title: string; sub?: string; chips: string[] }
  | { k: "flow"; eyebrow: string; title: string; steps: { t: string; b: string }[]; note?: string }
  | { k: "code"; eyebrow: string; title: string; code: string; note?: string; label?: string };

export const CTA = content.cta;

const mono = "Consolas, 'Courier New', monospace";
const gradText = (a: Accent): CSSProperties => ({ backgroundImage: grad(a), WebkitBackgroundClip: "text", color: "transparent" });

/** Pick a headline size so the longest line fits the 940px content width. */
const fit = (title: string, max: number, min = 64) => {
  const longest = Math.max(...title.split("\n").map((l) => l.length));
  return Math.max(min, Math.min(max, Math.floor(940 / (longest * 0.56))));
};

// ---------- chrome: background, header, footer ----------
const Bg = ({ accent }: { accent: Accent }) => (
  <AbsoluteFill style={{ background: colors.bg }}>
    <AbsoluteFill style={{ background: `radial-gradient(1000px circle at 12% 0%, ${accent.a}70, transparent 60%)` }} />
    <AbsoluteFill style={{ background: `radial-gradient(900px circle at 100% 100%, ${accent.b}55, transparent 62%)` }} />
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.065) 2px, transparent 2px)", backgroundSize: "54px 54px" }} />
    {[720, 1040].map((d) => (
      <div key={d} style={{ position: "absolute", right: -d / 2.4, top: -d / 2.6, width: d, height: d, borderRadius: d, border: "2px solid rgba(255,255,255,0.05)" }} />
    ))}
  </AbsoluteFill>
);

const Header = ({ label, accent }: { label: string; accent: Accent }) => (
  <div style={{ position: "absolute", left: 70, right: 70, top: 56, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Img src={staticFile("logo-mark.png")} style={{ width: 52, height: 52 }} />
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: colors.gold }}>MDXTORA</div>
    </div>
    <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "#fff", padding: "10px 24px", borderRadius: 999, background: `${accent.a}33`, border: `1.5px solid ${accent.a}` }}>{label}</div>
  </div>
);

const Footer = ({ page, total, accent }: { page: number; total: number; accent: Accent }) => (
  <div style={{ position: "absolute", left: 70, right: 70, bottom: 54, display: "flex", alignItems: "center", gap: 28 }}>
    <div style={{ flex: 1, display: "flex", gap: 8 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ flex: 1, height: 7, borderRadius: 7, background: i < page ? grad(accent) : "rgba(255,255,255,0.16)", opacity: i === page - 1 ? 1 : i < page ? 0.55 : 1 }} />
      ))}
    </div>
    {page < total ? (
      <div style={{ width: 64, height: 64, borderRadius: 64, background: grad(accent), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <IconArrow size={34} color="#10131f" />
      </div>
    ) : null}
  </div>
);

const Frame = ({ accent, label, page, total, children, bleed }: { accent: Accent; label: string; page: number; total: number; children: ReactNode; bleed?: ReactNode }) => (
  <AbsoluteFill>
    <Bg accent={accent} />
    <Header label={label} accent={accent} />
    <AbsoluteFill style={{ padding: "150px 70px 140px", justifyContent: "center" }}>{children}</AbsoluteFill>
    {bleed}
    <Footer page={page} total={total} accent={accent} />
  </AbsoluteFill>
);

// ---------- text atoms ----------
const Eyebrow = ({ accent, children }: { accent: Accent; children: ReactNode }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
    <div style={{ width: 54, height: 5, borderRadius: 5, background: grad(accent) }} />
    <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: accent.b }}>{children}</div>
  </div>
);

/** Multi-line titles: last line gets the accent gradient. */
const Title = ({ children, size, accent }: { children: string; size: number; accent: Accent }) => {
  const lines = children.split("\n");
  return (
    <div style={{ fontFamily: display, fontSize: size, lineHeight: 1.04, color: "#fff", letterSpacing: -1 }}>
      {lines.map((l, i) => (
        <div key={i} style={i === lines.length - 1 && lines.length > 1 ? gradText(accent) : undefined}>{l}</div>
      ))}
    </div>
  );
};

const Note = ({ children }: { children: ReactNode }) => (
  <div style={{ marginTop: 26, fontFamily: inter, fontWeight: 600, fontSize: 32, lineHeight: 1.35, color: colors.gold, display: "flex", gap: 14 }}>
    <span>★</span>
    <span>{children}</span>
  </div>
);

const Ta = ({ children, size = 42 }: { children: ReactNode; size?: number }) => (
  <div style={{ fontFamily: tamil, fontWeight: 700, fontSize: size, lineHeight: 1.45, color: colors.gold, marginTop: 20 }}>{children}</div>
);

// ---------- slide kinds ----------
const Cover = ({ s, accent }: { s: Extract<Slide, { k: "cover" }>; accent: Accent }) => (
  <>
    <div style={{ marginTop: -10 }}>
      <Eyebrow accent={accent}>{s.eyebrow}</Eyebrow>
      <Title size={fit(s.title, 126, 84)} accent={accent}>{s.title}</Title>
      {s.tamil ? <Ta size={40}>{s.tamil}</Ta> : null}
    </div>
    <div style={{ marginTop: 44, display: "flex", justifyContent: "center", position: "relative", height: 560 }}>
      {s.shot || s.mock ? (
        <BrowserFrame src={s.shot} url={s.url ?? ""} width={900} accent={accent} style={{ transform: "perspective(1800px) rotateX(6deg) rotateZ(-2.5deg)", transformOrigin: "50% 0%" }}>
          {s.mock ? <WebMock accent={accent} /> : null}
        </BrowserFrame>
      ) : null}
      {s.logos ? (
        <div style={{ display: "flex", gap: 28, alignItems: "center", alignSelf: "center" }}>
          {s.logos.map((l, i) => (
            <Img key={l} src={staticFile(l)} style={{ width: 270, height: 270, borderRadius: 64, transform: `translateY(${i === 1 ? -36 : 0}px)`, filter: `drop-shadow(0 30px 60px ${accent.a}77)` }} />
          ))}
        </div>
      ) : null}
    </div>
  </>
);

const List = ({ s, accent }: { s: Extract<Slide, { k: "list" }>; accent: Accent }) => {
  const n = s.items.length;
  const tSize = n > 6 ? 33 : n > 4 ? 37 : 42;
  const bSize = n > 6 ? 25 : n > 4 ? 28 : 31;
  const pad = n > 6 ? 14 : n > 4 ? 18 : 24;
  const gap = n > 6 ? 10 : n > 4 ? 14 : 20;
  const badge = n > 6 ? 52 : 62;
  return (
    <>
      <Eyebrow accent={accent}>{s.eyebrow}</Eyebrow>
      <Title size={fit(s.title, 100, 70)} accent={accent}>{s.title}</Title>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap }}>
        {s.items.map((it, i) => (
          <div key={it.t} style={{ ...glass, borderRadius: 26, padding: `${pad}px 26px`, display: "flex", alignItems: "center", gap: 24, background: "rgba(255,255,255,0.065)" }}>
            <div style={{ width: badge, height: badge, borderRadius: badge, flexShrink: 0, background: grad(accent), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: badge * 0.46, color: "#10131f" }}>{i + 1}</div>
            <div>
              <div style={{ fontFamily: inter, fontWeight: 800, fontSize: tSize, lineHeight: 1.2, color: "#fff" }}>{it.t}</div>
              {it.b ? <div style={{ fontFamily: inter, fontWeight: 500, fontSize: bSize, lineHeight: 1.28, color: colors.muted, marginTop: 3 }}>{it.b}</div> : null}
            </div>
          </div>
        ))}
      </div>
      {s.note ? <Note>{s.note}</Note> : null}
    </>
  );
};

const Chips = ({ s, accent }: { s: Extract<Slide, { k: "chips" }>; accent: Accent }) => (
  <>
    <Eyebrow accent={accent}>{s.eyebrow}</Eyebrow>
    <Title size={fit(s.title, 110, 70)} accent={accent}>{s.title}</Title>
    {s.sub ? <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 36, lineHeight: 1.35, color: colors.muted, marginTop: 24 }}>{s.sub}</div> : null}
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 42 }}>
      {s.chips.map((c) => (
        <div key={c} style={{ fontFamily: inter, fontWeight: 700, fontSize: 38, color: "#fff", padding: "16px 34px", borderRadius: 22, background: `${accent.a}30`, border: `2px solid ${accent.a}99` }}>{c}</div>
      ))}
    </div>
  </>
);

const Flow = ({ s, accent }: { s: Extract<Slide, { k: "flow" }>; accent: Accent }) => (
  <>
    <Eyebrow accent={accent}>{s.eyebrow}</Eyebrow>
    <Title size={fit(s.title, 100, 70)} accent={accent}>{s.title}</Title>
    <div style={{ marginTop: 40 }}>
      {s.steps.map((st, i) => (
        <div key={st.t} style={{ display: "flex", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 76, height: 76, borderRadius: 76, background: grad(accent), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 40, color: "#10131f" }}>{i + 1}</div>
            {i < s.steps.length - 1 ? <div style={{ width: 4, flex: 1, minHeight: 34, background: `linear-gradient(${accent.a}, ${accent.b}00)` }} /> : null}
          </div>
          <div style={{ paddingBottom: i < s.steps.length - 1 ? 30 : 0, paddingTop: 4 }}>
            <div style={{ fontFamily: display, fontSize: 56, color: "#fff", lineHeight: 1.1 }}>{st.t}</div>
            <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: colors.muted, marginTop: 6 }}>{st.b}</div>
          </div>
        </div>
      ))}
    </div>
    {s.note ? <Note>{s.note}</Note> : null}
  </>
);

const Code = ({ s, accent }: { s: Extract<Slide, { k: "code" }>; accent: Accent }) => (
  <>
    <Eyebrow accent={accent}>{s.eyebrow}</Eyebrow>
    <Title size={fit(s.title, 100, 70)} accent={accent}>{s.title}</Title>
    <div style={{ marginTop: 38, borderRadius: 30, overflow: "hidden", border: "2px solid rgba(255,255,255,0.14)", boxShadow: `0 30px 90px ${accent.a}44`, background: "#0A0C16" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 26px", background: "rgba(255,255,255,0.06)" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div key={c} style={{ width: 16, height: 16, borderRadius: 16, background: c }} />
        ))}
        <div style={{ marginLeft: 14, fontFamily: mono, fontSize: 22, color: colors.muted }}>{s.label ?? "terminal"}</div>
      </div>
      <pre style={{ margin: 0, padding: "30px 36px 36px", fontFamily: mono, fontSize: 30, lineHeight: 1.55, color: "#E6EAF5", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{s.code}</pre>
    </div>
    {s.note ? <Note>{s.note}</Note> : null}
  </>
);

export const CtaSlide = ({ page, total }: { accent: Accent; page: number; total: number }) => {
  const web = ACCENTS.web;
  return (
    <Frame accent={web} label="WORK WITH US" page={page} total={total}>
      <Eyebrow accent={web}>LET'S TALK</Eyebrow>
      <Title size={112} accent={web}>{CTA.title}</Title>
      <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 38, lineHeight: 1.35, color: colors.muted, marginTop: 24 }}>{CTA.sub}</div>
      <Ta size={38}>{CTA.tamil}</Ta>
      <div style={{ ...glass, borderRadius: 40, marginTop: 40, padding: 34, display: "flex", alignItems: "center", gap: 36, background: "rgba(255,255,255,0.07)" }}>
        <div style={{ padding: 18, borderRadius: 28, background: "#fff", flexShrink: 0 }}>
          <QrSvg text={`https://${CTA.site}`} size={210} fg="#0B0B1A" bg="#fff" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: inter, fontWeight: 800, fontSize: 34, color: "#10131f", padding: "16px 32px", borderRadius: 999, background: grad(web), alignSelf: "flex-start" }}>
            <IconSend size={32} />
            Send us a DM
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <IconMail size={36} />
            <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 33, color: "#fff" }}>{CTA.email}</div>
          </div>
          <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 30, color: colors.gold }}>{CTA.site}</div>
        </div>
      </div>
    </Frame>
  );
};

export const SlideView = ({ slide, accent, page, total, label }: { slide: Slide; accent: Accent; page: number; total: number; label: string }) => (
  <Frame accent={accent} label={label} page={page} total={total}>
    {slide.k === "cover" && <Cover s={slide} accent={accent} />}
    {slide.k === "list" && <List s={slide} accent={accent} />}
    {slide.k === "chips" && <Chips s={slide} accent={accent} />}
    {slide.k === "flow" && <Flow s={slide} accent={accent} />}
    {slide.k === "code" && <Code s={slide} accent={accent} />}
  </Frame>
);

export type Carousel = { id: string; accent: string; label?: string; slides: Slide[] };
export const carousels = content.carousels as unknown as Carousel[];

export const CAROUSEL_LABELS: Record<string, string> = {
  intro: "ABOUT US",
  qr: "QRINST",
  qrdev: "QRINST API",
  fav: "FAVIQO",
  way: "WAYVERT",
  web: "WEBSITES",
};

/** Stable composition/file id for a slide: e.g. "qr-03". The last slide of every carousel is the website CTA. */
export const slideId = (c: Carousel, i: number) => `${c.id}-${String(i + 1).padStart(2, "0")}`;
