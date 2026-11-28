import { OG_SIZE, renderOgImage } from "../og";

export const alt = "PhaseRoll Blog: photo album journal ideas and guides";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    kicker: "PhaseRoll Blog",
    headline: (
      <>
        Notes on keeping life&rsquo;s&nbsp;
        <span style={{ fontStyle: "italic" }}>chapters</span>
      </>
    ),
    headlineSize: 88,
  });
}
