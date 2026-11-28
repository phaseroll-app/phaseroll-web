import { OG_SIZE, renderOgImage } from "../../og";
import { getPost } from "../posts";

export const alt = "An article from the PhaseRoll Blog";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderOgImage({
    kicker: "PhaseRoll Blog",
    headline: getPost(slug)?.title ?? "PhaseRoll Blog",
    headlineSize: 64,
  });
}
