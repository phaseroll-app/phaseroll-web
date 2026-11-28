import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const SPECTRUM = [
  "#E4572E",
  "#F2A03D",
  "#F5D03C",
  "#6FBF6B",
  "#4EC3D6",
  "#5B7FD4",
  "#8B6FD1",
];

export async function renderOgImage({
  kicker,
  headline,
  headlineSize = 104,
  subline,
}: {
  kicker: ReactNode;
  headline: ReactNode;
  headlineSize?: number;
  subline?: string;
}) {
  const assets = join(process.cwd(), "assets");
  const [roman, italic, sans, logo] = await Promise.all([
    readFile(join(assets, "NyghtSerif-Regular.otf")),
    readFile(join(assets, "NyghtSerif-RegularItalic.otf")),
    readFile(join(assets, "Geist-Regular.ttf")),
    readFile(join(process.cwd(), "public", "logo.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#0A0A0A",
          padding: "72px",
          fontFamily: "Nyght Serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 42,
          }}
        >
          <img
            src={`data:image/png;base64,${logo.toString("base64")}`}
            alt="PhaseRoll"
            width={48}
            height={48}
          />
          <div style={{ display: "flex" }}>
            Phase<span style={{ fontStyle: "italic" }}>Roll</span>
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              fontSize: 30,
              opacity: typeof kicker === "string" ? 0.6 : 1,
            }}
          >
            {kicker}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: typeof headline === "string" ? "block" : "flex",
              fontSize: headlineSize,
              lineHeight: 1.05,
            }}
          >
            {headline}
          </div>
          {subline ? (
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 30,
                color: "#5B5B5B",
              }}
            >
              {subline}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", height: 10 }}>
          {SPECTRUM.map((colour) => (
            <div key={colour} style={{ flex: 1, background: colour }} />
          ))}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Nyght Serif", data: roman, style: "normal", weight: 400 },
        { name: "Nyght Serif", data: italic, style: "italic", weight: 400 },
        { name: "Geist", data: sans, style: "normal", weight: 400 },
      ],
    },
  );
}
