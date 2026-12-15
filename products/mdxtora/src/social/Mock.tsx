import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import { colors, display, inter, type Accent } from "../brand";
import { grad } from "../scenes/ui";

/** Browser window that shows either a real product screenshot (`src`) or custom children. */
export const BrowserFrame = ({
  src,
  url,
  width,
  accent,
  children,
  style,
}: {
  src?: string;
  url: string;
  width: number;
  accent: Accent;
  children?: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    style={{
      width,
      borderRadius: 30,
      overflow: "hidden",
      background: "#fff",
      border: "2px solid rgba(255,255,255,0.18)",
      boxShadow: `0 40px 120px ${accent.a}77, 0 10px 40px rgba(0,0,0,0.5)`,
      ...style,
    }}
  >
    <div style={{ height: 56, background: "#ECEEF3", display: "flex", alignItems: "center", gap: 10, padding: "0 22px" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <div key={c} style={{ width: 15, height: 15, borderRadius: 15, background: c }} />
      ))}
      <div style={{ marginLeft: 16, flex: 1, height: 34, borderRadius: 17, background: "#fff", fontFamily: inter, fontWeight: 600, fontSize: 20, color: "#6B7185", display: "flex", alignItems: "center", padding: "0 18px" }}>
        {url}
      </div>
    </div>
    {src ? <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} /> : children}
  </div>
);

/** A generic "your business website" mock, drawn in code, for the website-service content. */
export const WebMock = ({ accent }: { accent: Accent }) => (
  <div style={{ background: "#0E1020", padding: 34, minHeight: 470 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ fontFamily: display, fontSize: 36, color: "#fff" }}>Your Brand</div>
      <div style={{ display: "flex", gap: 22, fontFamily: inter, fontWeight: 600, fontSize: 22, color: colors.muted }}>
        <span>Home</span>
        <span>Services</span>
        <span>Contact</span>
      </div>
    </div>
    <div style={{ marginTop: 30, borderRadius: 24, padding: "36px 38px", background: grad(accent) }}>
      <div style={{ fontFamily: display, fontSize: 56, lineHeight: 1.05, color: "#10131f" }}>
        Your business,
        <br />
        online.
      </div>
      <div style={{ marginTop: 22, display: "inline-block", fontFamily: inter, fontWeight: 800, fontSize: 22, color: "#fff", background: "#10131f", padding: "12px 28px", borderRadius: 999 }}>Contact us</div>
    </div>
    <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
      {[colors.qr.a, colors.fav.a, colors.way.a].map((c) => (
        <div key={c} style={{ flex: 1, height: 120, borderRadius: 18, background: `${c}88` }} />
      ))}
    </div>
  </div>
);

export const IconSend = ({ size = 40, color = "#10131f" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
  </svg>
);

export const IconMail = ({ size = 40, color = "#fff" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

export const IconArrow = ({ size = 40, color = "#fff" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);
