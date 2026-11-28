import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "../site";
import { POSTS, formatPostDate } from "./posts";

const TITLE = "PhaseRoll Blog: Photo Album Journal Ideas and Guides";
const DESCRIPTION =
  "Guides, comparisons, and prompts for keeping a photo album journal, from your baby's first year to your next trip.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME,
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "PhaseRoll Blog",
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    blogPost: POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.datePublished,
    })),
  };

  return (
    <main className="info-page article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="info-page__nav" aria-label="Back to PhaseRoll">
        <Link className="info-page__back" href="/">
          ← PhaseRoll
        </Link>
      </nav>

      <div className="info-page__content">
        <header className="article__header">
          <p className="caption">PhaseRoll Blog</p>
          <h1 className="display-l">
            Notes on keeping life&apos;s <span className="em">chapters.</span>
          </h1>
          <p className="article__intro mute">{DESCRIPTION}</p>
        </header>

        <ol className="post-list">
          {POSTS.map((post) => (
            <li key={post.slug} className="post-list__item">
              <p className="post-list__meta caption">
                {post.category} · {formatPostDate(post.datePublished)} ·{" "}
                {post.readingMinutes} min read
              </p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mute">{post.excerpt}</p>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
