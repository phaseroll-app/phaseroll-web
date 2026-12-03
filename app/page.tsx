import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { DownloadLinks } from "./components/DownloadLinks";
import { FilmStrip } from "./components/FilmStrip";
import { HeroMockup } from "./components/HeroMockup";
import { Logo } from "./components/Logo";
import { ParallaxText } from "./components/ParallaxText";
import { Pricing } from "./components/Pricing";
import { Reveal } from "./components/Reveal";
import { ScreenshotGallery } from "./components/ScreenshotGallery";
import { pricingMarketForCountry } from "./pricing";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

const MOCKUPS = [
  {
    src: "/screenshots/01-phases.webp",
    alt: "Photo covers for the chapters of a life in the Phases view",
    caption: "01 — Phase list",
    slot: "Slot 01 — phase list",
  },
  {
    src: "/screenshots/02-diary-memories.webp",
    alt: "Photo memories arranged like prints on a diary page",
    caption: "02 — Phase diary",
    slot: "Slot 02 — phase diary",
  },
  {
    src: "/screenshots/03-memory-viewer.webp",
    alt: "An open memory with the story behind the photo",
    caption: "03 — Behind the Memory",
    slot: "Slot 03 — memory viewer",
  },
  {
    src: "/screenshots/04-timeline.webp",
    alt: "Memories grouped by date on the timeline",
    caption: "04 — Timeline",
    slot: "Slot 04 — timeline",
  },
  {
    src: "/screenshots/05-journal.webp",
    alt: "A written journal entry in a Phase diary",
    caption: "05 — Journal",
    slot: "Slot 05 — journal",
  },
  {
    src: "/screenshots/06-milestone.webp",
    alt: "A milestone marking a moment in a Phase",
    caption: "06 — Milestone",
    slot: "Slot 06 — milestone",
  },
  {
    src: "/screenshots/07-weekly-reflections.webp",
    alt: "A weekly reflection revisiting memories from the week",
    caption: "07 — Weekly reflections",
    slot: "Slot 07 — weekly reflections",
  },
  {
    src: "/screenshots/08-roll-call.webp",
    alt: "Roll Call tickets for collecting memories together",
    caption: "08 — Roll Call",
    slot: "Slot 08 — roll call",
  },
  {
    src: "/screenshots/09-monthly-recaps.webp",
    alt: "A monthly recap bringing photos from the month together",
    caption: "09 — Monthly recaps",
    slot: "Slot 09 — monthly recaps",
  },
  {
    src: "/screenshots/10-future-capsules.webp",
    alt: "Future Capsules with dates for opening sealed notes",
    caption: "10 — Future Capsules",
    slot: "Slot 10 — future capsules",
  },
];

export default async function Home() {
  const requestHeaders = await headers();
  const countryCode =
    requestHeaders.get("x-vercel-ip-country") ??
    requestHeaders.get("cf-ipcountry") ??
    process.env.PHASEROLL_PRICING_COUNTRY ??
    (process.env.NODE_ENV === "development" ? "IN" : null);
  const pricingMarket = pricingMarketForCountry(countryCode);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    alternateName: "PhaseRoll: Photo Album Journal",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS",
    isAccessibleForFree: true,
    featureList: [
      "Photo album journal organized by life chapters (Phases)",
      "Photo and video albums arranged day by day",
      "Behind the Memory prompts for photos and videos",
      "Text or voice stories attached to media",
      "Pro journal entries and milestones",
      "Goals with deadlines",
      "Weekly reflections with text or voice answers",
      "Future Capsules with notes or voice messages",
      "Nostalgic camera styles",
      "Shared event albums with Roll Call, purchased separately",
    ],
    sameAs: [
      "https://x.com/phaseroll",
      "https://instagram.com/phaseroll",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <main id="main">
        <section className="frame hero" aria-labelledby="hero-title">
          <div className="frame__inner hero__inner">
            <ParallaxText className="hero__head">
              <Logo className="logo--hero" priority />
              <p className="caption hero__kicker">The photo album journal</p>
              <h1 className="display-xl hero__title" id="hero-title">
                <span className="motto-word">Remember</span>{" "}
                <span className="motto-word">life</span>{" "}
                <span className="motto-word">in</span>{" "}
                <span className="motto-word em">phases.</span>
              </h1>
              <div className="hero-copy measure-52">
                <p className="hero-caption mute">
                  PhaseRoll is a photo album journal for the best phases of
                  your life. Create a Phase like{" "}
                  <span className="border-l-2 border-pink-500 pl-1 font-medium text-pink-500">
                    Japan Trip 2026
                  </span>{" "}
                  or{" "}
                  <span className="border-l-2 border-orange-500 pl-1 font-medium text-orange-500">
                    Our First Home
                  </span>
                  , fill it with the photos and videos you&rsquo;ll want to
                  return to, then write or record the story behind each one so
                  you never forget why it mattered.
                </p>
              </div>
              <DownloadLinks />
              <aside className="hero-social" aria-label="From the blog">
                <p className="hero-social__label">From the blog</p>
                <Link href="/blog/photo-album-journal-baby-couple-travel-memories">
                  Why a photo album journal is the best way to keep newborn,
                  couple, and travel memories&nbsp;&rarr;
                </Link>
              </aside>
            </ParallaxText>

            <div className="hero__mockup">
              <HeroMockup {...MOCKUPS[0]} />
            </div>
          </div>
        </section>

        <Reveal>
          <section
            className="frame frame--center story-frame"
            aria-labelledby="problem"
          >
            <div className="frame__inner frame__inner--narrow">
              <h2 className="display-l" id="problem">
                Albums keep photos. A photo album journal keeps{" "}
                <span className="em">why they mattered.</span>
              </h2>
              <p className="body mute measure-60">
                PhaseRoll is a photo album and a journal on the same page. Every
                photo and video lives inside a chapter of your life, right next
                to the stories, milestones, and voices that give it meaning.
              </p>
              <div className="difference-grid">
                <article className="difference-card difference-card--album">
                  <div className="polaroid" aria-hidden="true">
                    <div className="polaroid__photo">
                      <Image
                        src="/japan_collage.jpg"
                        alt=""
                        fill
                        sizes="(min-width: 640px) 24rem, 82vw"
                      />
                    </div>
                    <p>Japan · Jan 2026</p>
                  </div>
                  <div className="difference-card__copy">
                    <p className="caption">A photo album</p>
                    <h3>Media grouped in one place</h3>
                    <p>
                      Useful for finding photos and videos later, usually by
                      person, event, or date.
                    </p>
                  </div>
                </article>
                <div className="difference-versus" aria-hidden="true">
                  <span>VS</span>
                </div>
                <article className="difference-card difference-card--phase">
                  <div className="phase-book" aria-hidden="true">
                    <div className="phase-book__page">
                      <div className="phase-book__eyebrow">
                        <span>Phase I</span>
                        <span>Contents</span>
                      </div>
                      <div className="phase-book__image">
                        <Image
                          src="/fuji_album.jpg"
                          alt=""
                          fill
                          sizes="(min-width: 640px) 30rem, 88vw"
                        />
                      </div>
                      <div className="phase-book__details">
                        <p>Japan Trip 2026</p>
                        <span>873 memories · 12 journals · 6 milestones</span>
                      </div>
                    </div>
                  </div>
                  <div className="difference-card__copy">
                    <p className="caption">A photo album journal</p>
                    <h3>A chapter you can return to</h3>
                    <p>
                      A title, cover, story, and sub-phases, with the memories,
                      journals, goals, and milestones that made the chapter yours.
                    </p>
                    <div className="difference-tiers">
                      <p className="difference-tier">
                        <strong>Free</strong>
                        <span>photos, videos, and Behind the Memory</span>
                      </p>
                      <p className="difference-tier">
                        <strong>Pro</strong>
                        <span>
                          sub-phases, journals, milestones, goals, and weekly
                          reflections
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section
            className="frame mockups-frame"
            aria-labelledby="mockups"
          >
            <div className="frame__inner">
              <h2 className="display-l" id="mockups">
                Step inside <span className="em">PhaseRoll.</span>
              </h2>
              <p className="body mute measure-60 mockups-intro">
                Start with a chapter worth remembering. Add to it as life
                unfolds, then return anytime to see the whole story take shape.
              </p>
              <ol className="phase-flow" aria-label="How PhaseRoll works">
                <li className="phase-flow__step">
                  <span className="phase-flow__number">01</span>
                  <div>
                    <h3>Create a Phase</h3>
                    <p>
                      Choose a chapter worth remembering, like life in a new
                      city, a dream trip, or building something of your own.
                    </p>
                  </div>
                </li>
                <li className="phase-flow__step">
                  <span className="phase-flow__number">02</span>
                  <div>
                    <h3>Save what happens</h3>
                    <p>
                      Add the story behind your photos and videos in text or
                      voice. Preserve what happened, how it felt, and the details
                      you want to carry with you.
                    </p>
                  </div>
                </li>
                <li className="phase-flow__step">
                  <span className="phase-flow__number">03</span>
                  <div>
                    <h3>Relive it anytime</h3>
                    <p>
                      Open any Phase later to see, hear, and
                      relive the people, places, and moments that made it special.
                    </p>
                  </div>
                </li>
              </ol>
              <ScreenshotGallery screens={MOCKUPS} />
            </div>
          </section>
        </Reveal>

        <section
          className="frame frame--ink film-section on-ink"
          aria-labelledby="features-title"
        >
          <div className="frame__inner">
            <div className="film-intro">
              <h2 className="display-l" id="features-title">
                Everything an album <span className="em">leaves out.</span>
              </h2>
              <p className="body measure-52">
                A photo album journal keeps each chapter together day by day,
                holds the story behind every photo or video, and deepens it with sub-phases,
                journals, goals, milestones, and weekly reflections.
              </p>
            </div>
            <FilmStrip />
          </div>
        </section>

        <Reveal>
          <section
            className="frame privacy-frame"
            aria-labelledby="storage"
          >
            <div className="frame__inner stack">
              <h2 className="display-l" id="storage">
                Your memories <span className="em">stay yours.</span>
              </h2>
              <p className="body mute measure-60">
                Your personal photos and videos use your device storage and
                private iCloud on Apple devices. Written stories, shared Roll
                Calls, and voice features also use PhaseRoll&apos;s services.
                You choose what to share.
              </p>
              <aside className="storage-note">
                <div className="storage-note__heading">
                  <h3>Bring your own cloud</h3>
                  <span>Coming soon</span>
                </div>
                <p>
                  Bring your own cloud support is coming soon. See our{" "}
                  <Link href="/privacy">Privacy Policy</Link> for how each feature
                  stores your content and the controls available to you.
                </p>
              </aside>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <Pricing market={pricingMarket} />
        </Reveal>

        <Reveal>
          <section
            className="frame download-frame"
            id="download"
            aria-labelledby="download-title"
          >
            <div className="frame__inner stack">
              <h2 className="display-l" id="download-title">
                Get the <span className="em">first</span> roll.
              </h2>
              <p className="body mute measure-60">
                Turn your camera roll into a photo album journal. Download
                PhaseRoll on the App Store and start your first chapter today.
              </p>
              <DownloadLinks />
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="footer on-ink">
        <div className="footer__inner">
          <Logo className="footer__logo" />
          <div className="footer__bottom">
            <div className="footer__meta">
              <span>© 2026 PhaseRoll</span>
              <span>
                Created with <span aria-label="love">❤️</span> by{" "}
                <a
                  href="https://indrajitvijayakumar.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Indrajit
                </a>
              </span>
            </div>
            <ul className="footer__links">
              <li>
                <Link className="footer__link" href="/blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link className="footer__link" href="/privacy">
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="footer__link" href="/terms">
                  Terms
                </Link>
              </li>
              <li>
                <Link className="footer__link" href="/support">
                  Support
                </Link>
              </li>
              <li>
                <a
                  className="footer__link"
                  href="https://x.com/phaseroll"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  className="footer__link"
                  href="https://instagram.com/phaseroll"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
