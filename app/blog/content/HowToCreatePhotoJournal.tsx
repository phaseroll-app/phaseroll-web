import Image from "next/image";
import { PhaseRollCallout, PhaseRollMark } from "./PhaseRollCallout";
import { APP_STORE_URL } from "../../site";

const IMG = "/blog/how-to-create-your-own-photo-journal";

type Photo = {
  file: string;
  alt: string;
  width: number;
  height: number;
  pexelsId: number;
  credit: string;
};

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Figure({
  photos,
  caption,
  priority = false,
}: {
  photos: Photo[];
  caption: string;
  priority?: boolean;
}) {
  const paired = photos.length > 1;
  return (
    <figure className={paired ? "article__figure article__figure--pair" : "article__figure"}>
      <div className="article__figure-frames">
        {photos.map((photo) => (
          <Image
            key={photo.file}
            src={`${IMG}/${photo.file}`}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={paired ? "(min-width: 48rem) 22rem, 50vw" : "(min-width: 48rem) 44rem, 100vw"}
            priority={priority}
          />
        ))}
      </div>
      <figcaption>
        {caption}{" "}
        <span className="article__credit">
          {photos.map((photo, i) => (
            <span key={photo.pexelsId}>
              {i > 0 ? " · " : "Photo: "}
              <Source href={`https://www.pexels.com/photo/${photo.pexelsId}/`}>
                {photo.credit}
              </Source>
            </span>
          ))}{" "}
          on Pexels
        </span>
      </figcaption>
    </figure>
  );
}

const PHOTOS = {
  spread: {
    file: "photo-journal-spread.jpg",
    alt: "An open black photo journal with prints, polaroids, washi tape, dried flowers, and pink tulips on a wooden table",
    width: 1600,
    height: 1600,
    pexelsId: 15636411,
    credit: "Kristyna Vyvolej To",
  },
  supplies: {
    file: "supplies-washi-stickers.jpg",
    alt: "Rolls of patterned washi tape, sticker sheets, markers, and a dotted notebook",
    width: 1600,
    height: 2133,
    pexelsId: 33740763,
    credit: "Berfintage",
  },
  prints: {
    file: "instant-prints.jpg",
    alt: "A pink instant camera beside a craft photo album and a scatter of small instant prints",
    width: 1600,
    height: 2133,
    pexelsId: 9721888,
    credit: "zh-ru",
  },
  planning: {
    file: "planning-layout.jpg",
    alt: "Someone laying out sheets of printed photos on a wooden floor before gluing them down",
    width: 1600,
    height: 2400,
    pexelsId: 7014482,
    credit: "George Milton",
  },
  attaching: {
    file: "attaching-photos.jpg",
    alt: "Hands pressing a small printed photo onto a journal page in afternoon sunlight",
    width: 1600,
    height: 2399,
    pexelsId: 15756560,
    credit: "Squared One",
  },
  captions: {
    file: "captions-and-postcards.jpg",
    alt: "A spiral photo journal with postcards, stamps, small photos, and handwritten notes",
    width: 1600,
    height: 2000,
    pexelsId: 16605269,
    credit: "Mohamed Hamdi",
  },
  memorabilia: {
    file: "memorabilia-spread.jpg",
    alt: "A journal spread of black and white photos, tickets, and paper scraps on a wooden desk",
    width: 1600,
    height: 2133,
    pexelsId: 36582881,
    credit: "fewmiracles",
  },
  finished: {
    file: "finished-journal.jpg",
    alt: "A woman with a finished photo journal open on her lap, pointing to a page",
    width: 1600,
    height: 2000,
    pexelsId: 16605273,
    credit: "Mohamed Hamdi",
  },
} satisfies Record<string, Photo>;

export function HowToCreatePhotoJournal() {
  return (
    <>
      <p className="article__lede">
        A <strong>photo journal</strong>{" "}is the simplest keepsake there is:
        photos you love, and a few words about why. You don&apos;t need to be
        crafty or own a printer. You need one chapter of your life worth
        keeping, a notebook, and an afternoon.
      </p>
      <p>
        This guide walks through making a physical photo album journal step by
        step, from picking photos to protecting the finished book. Then
        it shows how to do the same thing on your phone in a fraction of the
        time, without losing what makes the paper version special.
      </p>

      <Figure
        photos={[PHOTOS.spread]}
        caption="A finished spread: a few prints, a few words, a little texture."
        priority
      />

      <h2 id="what-is-a-photo-journal">What is a photo journal?</h2>
      <p>
        A photo journal (also called a photo album journal or a scrapbook
        journal) pairs photos with writing. A photo album only stores pictures.
        A diary only stores words. A photo journal keeps both together, so each
        picture comes with the story behind it: who was there, what was said,
        and why you pressed the shutter.
      </p>
      <p>
        It also doesn&apos;t have to cover your whole life. The best ones cover
        a single chapter, like a baby&apos;s first year, a relationship, a
        semester abroad, or a summer.
      </p>

      <h2 id="what-you-need">What you need</h2>
      <p>The basic kit costs less than a dinner out:</p>
      <ul>
        <li>
          <strong>A journal or album with sturdy pages.</strong>{" "}A
          mixed-media sketchbook, a kraft-paper scrapbook, or a ring binder
          with card inserts all work. Look for acid-free, lignin-free paper so
          the pages don&apos;t yellow or eat your prints.
        </li>
        <li>
          <strong>Printed photos.</strong>{" "}Standard 4×6 in prints, smaller
          wallet prints, or instant film.
        </li>
        <li>
          <strong>Something to attach them.</strong>{" "}Photo corners, an
          acid-free glue stick, or double-sided photo-safe tape.
        </li>
        <li>
          <strong>A pen that won&apos;t smudge or bleed.</strong>{" "}A fine
          archival pigment pen is ideal.
        </li>
        <li>
          <strong>Optional extras.</strong>{" "}Washi tape, stickers, stamps,
          scissors, and a pocket envelope for loose keepsakes.
        </li>
      </ul>

      <Figure
        photos={[PHOTOS.supplies, PHOTOS.prints]}
        caption="Washi tape and stickers add texture. Instant prints are already journal-sized."
      />

      <h2 id="how-to-make-a-photo-journal">How to make a photo journal in 8 steps</h2>

      <h3 id="step-1">1. Pick one chapter</h3>
      <p>
        Most unfinished photo journals fail at the first step, because they
        try to cover everything. Pick a chapter with a clear beginning and end:
        &ldquo;Our trip to Portugal&rdquo;, &ldquo;Maya&apos;s first year&rdquo;,
        or &ldquo;The year we moved to Austin&rdquo;. A boundary makes it
        finishable.
      </p>

      <h3 id="step-2">2. Curate ruthlessly</h3>
      <p>
        Go through your camera roll and favorite photos for the chapter, then
        cut that list in half. Then cut it again. Aim for 2–4 photos per
        page. Keep the photos with a story attached, not just the
        sharpest ones. A blurry photo of everyone laughing beats a perfect
        photo of a monument.
      </p>

      <h3 id="step-3">3. Print the photos</h3>
      <p>
        A pharmacy kiosk, an online print service, or a pocket photo printer
        all work. A few things to decide:
      </p>
      <ul>
        <li>
          <strong>Size.</strong>{" "}4×6 in fills a page. For collages, try
          wallet prints or 3.5×5 in. Instax Mini film is about the size of a
          credit card, which leaves room to write beside it.
        </li>
        <li>
          <strong>Finish.</strong>{" "}Matte prints hide fingerprints and glare
          and are easier to write on. Glossy prints look richer but scuff more
          easily.
        </li>
        <li>
          <strong>Borders.</strong>{" "}A thin white border gives you room to
          write a date without covering the image.
        </li>
      </ul>

      <h3 id="step-4">4. Plan each spread before you glue</h3>
      <p>
        Lay the prints out on the open pages and move them around until the
        spread tells a little story: a wide shot to set the scene, a close-up,
        and a detail. Leave space for writing, which is the part people skip
        and then regret. Snap a quick phone photo of the layout so you can
        rebuild it after you lift everything to glue.
      </p>

      <Figure
        photos={[PHOTOS.planning, PHOTOS.attaching]}
        caption="Lay it all out first, then attach one print at a time."
      />

      <h3 id="step-5">5. Attach the photos safely</h3>
      <p>
        Photo corners are the safest choice, because the print never touches
        adhesive and can be removed later. If you use glue or tape, choose
        products labeled acid-free or photo-safe. The{" "}
        <Source href="https://www.loc.gov/preservation/care/photo.html">
          Library of Congress&apos;s photo care guidance
        </Source>{" "}
        warns against rubber cement, pressure-sensitive tapes, and
        &ldquo;magnetic&rdquo; self-adhesive album pages, all of which can
        stain or damage prints over time.
      </p>

      <h3 id="step-6">6. Write the story next to each photo</h3>
      <p>
        This is what turns an album into a journal. You don&apos;t need
        paragraphs. One or two honest sentences next to a photo will mean more
        in twenty years than a perfect layout. If you&apos;re stuck, use a
        prompt:
      </p>
      <ul className="article__prompts">
        <li>What happened right before this photo was taken?</li>
        <li>What could you hear, smell, or taste?</li>
        <li>What was someone saying that the photo can&apos;t show?</li>
        <li>What were you worried about, or excited about, that week?</li>
        <li>What would you tell yourself the first time you look back at this?</li>
      </ul>
      <p>
        Write the date and place on every page. Your future self will not
        remember which beach it was.
      </p>

      <h3 id="step-7">7. Add memorabilia</h3>
      <p>
        Ticket stubs, a pressed flower, a hospital bracelet, a handwritten
        note, a boarding pass, a receipt from the restaurant where you got
        engaged. These are the details that make a physical journal feel
        alive. Tape a glassine or paper envelope inside the back cover for
        anything too bulky to stick flat.
      </p>

      <Figure
        photos={[PHOTOS.captions, PHOTOS.memorabilia]}
        caption="Handwriting and keepsakes turn a page of photos into a page of memories."
      />

      <h3 id="step-8">8. Protect and store it</h3>
      <p>
        Keep the finished journal somewhere cool, dry, and dark, away from
        attics, basements, and sunny shelves. The Library of Congress
        recommends storing photographs at a stable, moderate temperature and
        relative humidity, since heat, damp, and swings between the two speed
        up fading and curling. Slip a sheet of acid-free tissue between
        heavily decorated pages so they don&apos;t stick together.
      </p>

      <h2 id="ideas">Photo journal ideas to start with</h2>
      <ul>
        <li>
          <strong>Baby&apos;s first year.</strong>{" "}One spread per month,
          with a photo, a milestone, and a line about what each day felt like.
        </li>
        <li>
          <strong>A couple journal.</strong>{" "}How you met, first trip,
          first home, with one memory each of you writes.
        </li>
        <li>
          <strong>A travel journal.</strong>{" "}One page per day: a wide
          shot, a food photo, a ticket, and the best thing someone said.
        </li>
        <li>
          <strong>A year in 12 pages.</strong>{" "}One page per month with the
          best three photos.
        </li>
        <li>
          <strong>A gift journal.</strong>{" "}Photos of a friendship or a
          parent&apos;s life, with notes from people who love them.
        </li>
      </ul>

      <h2 id="limits-of-paper">Where a paper photo journal falls short</h2>
      <p>
        A handmade journal is lovely to hold. It&apos;s also slow, which is
        why so many stall halfway. The honest trade-offs:
      </p>
      <ul>
        <li>
          <strong>It takes hours.</strong>{" "}Choosing, printing, arranging,
          and gluing takes an afternoon per chapter, so it rarely happens while
          the memories are still fresh.
        </li>
        <li>
          <strong>It can&apos;t hold video or voice.</strong>{" "}A first word, a
          wedding toast, or the sound of waves won&apos;t fit on a page.
        </li>
        <li>
          <strong>There&apos;s only one copy.</strong>{" "}A flood, a fire, or a
          move can take it, and only one person can hold it at a time.
        </li>
        <li>
          <strong>It&apos;s hard to share the work.</strong>{" "}Your partner,
          friends, and family all have photos too, and they&apos;re on their
          phones.
        </li>
      </ul>

      <h2 id="digital-photo-journal">How to make a photo journal digitally</h2>
      <p>
        The same eight steps work on your phone, minus the printing and the
        glue. Your photos are already there. What&apos;s usually missing is
        the structure (a chapter with a beginning and end) and the story
        (words or a voice next to each photo). That&apos;s exactly the gap{" "}
        <PhaseRollMark />{" "}was built to fill.
      </p>

      <PhaseRollCallout label="Make it in PhaseRoll">
        <p>
          PhaseRoll is a photo album journal for the chapters of your life.
          Here&apos;s how each paper step translates:
        </p>
        <ul>
          <li>
            <strong>Pick one chapter</strong>{" "}becomes a Phase, like
            &ldquo;Lisbon 2026&rdquo; or &ldquo;Maya&apos;s first year&rdquo;.
          </li>
          <li>
            <strong>Print and glue</strong>{" "}becomes adding photos and videos
            straight from your camera roll, in seconds.
          </li>
          <li>
            <strong>Write the story</strong>{" "}becomes Behind the Memory: a
            few lines of text or a voice note attached to each photo, in your
            own voice.
          </li>
          <li>
            <strong>Flip back through it</strong>{" "}happens on its own. Each
            month closes with a monthly recap collage of its photos.
          </li>
          <li>
            <strong>Collect everyone&apos;s photos</strong>{" "}with Roll Call,
            where wedding or party guests add their photos, videos, and voice
            notes to one shared roll.
          </li>
        </ul>
        <p>
          The core photo album journal is free on iPhone.{" "}
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            Download PhaseRoll on the App Store
          </a>
          .
        </p>
      </PhaseRollCallout>

      <h2 id="paper-vs-digital">Paper vs digital photo journal</h2>
      <div className="article__table">
        <table>
          <thead>
            <tr>
              <th scope="col">Format</th>
              <th scope="col">Time per chapter</th>
              <th scope="col">Video and voice</th>
              <th scope="col">Backup and sharing</th>
              <th scope="col">Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">PhaseRoll</th>
              <td>Minutes, added as it happens</td>
              <td>Yes, plus a voice note per photo</td>
              <td>On your phone, with guests via Roll Call</td>
              <td>Keeping every chapter, while it&apos;s fresh</td>
            </tr>
            <tr>
              <th scope="row">Handmade paper journal</th>
              <td>An afternoon or more</td>
              <td>No</td>
              <td>One physical copy</td>
              <td>A single gift or heirloom</td>
            </tr>
            <tr>
              <th scope="row">Camera roll</th>
              <td>None</td>
              <td>Yes, but no story attached</td>
              <td>Backed up, but rarely revisited</td>
              <td>Capturing, not remembering</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        You don&apos;t have to pick one. Many people keep the everyday story
        in an app and make a paper journal for the one chapter they want to
        hold in their hands, like a wedding, a baby&apos;s first year, or a
        once-in-a-lifetime trip. The app does the remembering, and the paper
        becomes the gift.
      </p>

      <Figure
        photos={[PHOTOS.finished]}
        caption="Whichever format you choose, the point is to look back."
      />

      <h2 id="tips">Tips for actually finishing your photo journal</h2>
      <ul>
        <li>
          <strong>Start with the most recent chapter.</strong>{" "}The details
          are still fresh, and momentum matters more than chronology.
        </li>
        <li>
          <strong>Set a page limit.</strong>{" "}Twelve finished pages beat a
          hundred empty ones.
        </li>
        <li>
          <strong>Write first, decorate later.</strong>{" "}Stickers can wait.
          The story can&apos;t.
        </li>
        <li>
          <strong>Capture the story the same day.</strong>{" "}Even a
          ten-second voice note on your phone will help you write the page
          later.
        </li>
      </ul>
    </>
  );
}
