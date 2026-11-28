import { OG_SIZE, renderOgImage } from "./og";

export const alt =
  "PhaseRoll, a photo album journal for the best phases of your life. Your camera roll keeps pictures. PhaseRoll keeps why they mattered.";
export const size = OG_SIZE;
export const contentType = "image/png";

const APPLE_LOGO =
  "M17.05 12.54c.03 3.23 2.83 4.3 2.86 4.31-.02.08-.45 1.54-1.48 3.05-.89 1.3-1.81 2.59-3.26 2.62-1.42.03-1.88-.85-3.5-.85-1.62 0-2.13.82-3.47.88-1.4.05-2.46-1.4-3.36-2.69-1.83-2.64-3.23-7.47-1.35-10.73.93-1.62 2.6-2.64 4.41-2.67 1.38-.03 2.68.94 3.52.94.84 0 2.42-1.16 4.08-.99.7.03 2.65.28 3.9 2.11-.1.06-2.33 1.36-2.3 4.02ZM14.37 4.66c.75-.91 1.26-2.17 1.12-3.43-1.08.04-2.39.72-3.17 1.63-.7.81-1.31 2.1-1.15 3.34 1.21.09 2.44-.62 3.2-1.54Z";

function AppStoreBadge() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "#0A0A0A",
        color: "#FFFFFF",
        borderRadius: 999,
        padding: "12px 30px 12px 24px",
        fontFamily: "Geist",
      }}
    >
      <svg width="36" height="36" viewBox="0 0 24 24" fill="#FFFFFF">
        <path d={APPLE_LOGO} />
      </svg>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 15, lineHeight: 1.1 }}>
          Download on the
        </div>
        <div style={{ display: "flex", fontSize: 28, lineHeight: 1.1 }}>
          App Store
        </div>
      </div>
    </div>
  );
}

export default function OpengraphImage() {
  return renderOgImage({
    kicker: <AppStoreBadge />,
    headline: (
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex" }}>A photo album journal for</div>
        <div style={{ display: "flex" }}>
          the best&nbsp;<span style={{ fontStyle: "italic" }}>phases</span>
          &nbsp;of your life.
        </div>
      </div>
    ),
    headlineSize: 84,
    subline:
      "Your camera roll keeps pictures. PhaseRoll keeps why they mattered.",
  });
}
