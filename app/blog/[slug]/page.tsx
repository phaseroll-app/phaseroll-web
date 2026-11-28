import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadLinks } from "../../components/DownloadLinks";
import { SITE_NAME, SITE_URL } from "../../site";
import { POST_CONTENT } from "../content";
import { POSTS, formatPostDate, getPost } from "../posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  return {
    title: `${post.seoTitle} | ${SITE_NAME}`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seoTitle,
      description: post.description,
      siteName: SITE_NAME,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [SITE_NAME],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  const Content = POST_CONTENT[slug];
  if (!post || !Content) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = POSTS.filter((other) => other.slug !== post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}${post.image}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        keywords: post.keywords.join(", "),
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <main className="info-page article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="info-page__nav article__crumbs" aria-label="Breadcrumb">
        <Link className="info-page__back" href="/">
          PhaseRoll
        </Link>
        <span aria-hidden="true">/</span>
        <Link className="info-page__back" href="/blog">
          Blog
        </Link>
      </nav>

      <article className="info-page__content article">
        <header className="article__header">
          <p className="caption">{post.category}</p>
          <h1 className="display-l">{post.title}</h1>
          <p className="article__meta">
            <span>By the {SITE_NAME} team</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.dateModified}>
              {formatPostDate(post.dateModified)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
          </p>
        </header>

        <div className="article__body">
          <Content />
        </div>

        <section className="article__faq" aria-labelledby="faq">
          <h2 id="faq">Frequently asked questions</h2>
          {post.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <aside className="article__cta" aria-labelledby="article-cta">
          <p className="caption">PhaseRoll</p>
          <h2 className="display-l" id="article-cta">
            Remember life in <span className="em">phases.</span>
          </h2>
          <p className="mute">
            A photo album journal for the best phases of your life. Free on
            iPhone.
          </p>
          <DownloadLinks />
        </aside>

        {related.length > 0 && (
          <nav className="article__related" aria-labelledby="related">
            <h2 className="caption" id="related">
              Keep reading
            </h2>
            <ul>
              {related.map((other) => (
                <li key={other.slug}>
                  <Link href={`/blog/${other.slug}`}>{other.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
