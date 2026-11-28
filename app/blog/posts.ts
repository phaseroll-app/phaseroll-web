export type FaqItem = { question: string; answer: string };

export type PostMeta = {
  slug: string;
  title: string;
  /** Shorter title used for <title> and social cards. */
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  keywords: string[];
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  faq: FaqItem[];
};

export const POSTS: PostMeta[] = [
  {
    slug: "best-photo-album-journal-apps",
    title: "The 10 Best Photo Album Journal Apps in 2026, Compared",
    seoTitle: "10 Best Photo Album Journal Apps in 2026 (Compared)",
    description:
      "We compared the best photo album journal and photo journal apps of 2026, including Day One, Apple Journal, Journey, Diarium, Tinybeans, Qeepsake, Polarsteps, and PhaseRoll, on photos, voice notes, privacy, and price.",
    excerpt:
      "Day One, Apple Journal, Journey, Tinybeans, Polarsteps, and more, compared on photos, video, voice, privacy, and price, so you can pick the right home for your memories.",
    category: "Comparison",
    keywords: [
      "best photo album journal app",
      "photo album journal",
      "best photo journal app 2026",
      "photo journal app",
      "memory journal app",
      "digital scrapbook app",
      "Day One alternative",
      "journal app with photos and voice notes",
    ],
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    readingMinutes: 12,
    image: "/screenshots/example-timeline.png",
    imageAlt: "A PhaseRoll photo album journal for a Japan trip, arranged by day",
    faq: [
      {
        question: "What is a photo album journal?",
        answer:
          "A photo album journal combines a photo album and a written journal in one place. Instead of keeping pictures in one app and the story in another, every photo or video sits next to the words, or voice notes, that explain why it mattered.",
      },
      {
        question: "What is the best photo album journal app?",
        answer:
          "It depends on how you remember. PhaseRoll is best if you think in chapters, like a trip, a baby's first year, or a new home, and want the story behind every photo in text or voice. Day One is best for daily writers who add photos. Apple Journal is the best free option on iPhone. Tinybeans and Qeepsake suit parents, and Polarsteps suits travelers who want an automatic route map.",
      },
      {
        question: "What is the best free photo journal app?",
        answer:
          "Apple Journal is free and built into iPhone. Diarium is free on iOS and Android with a one-time Pro upgrade. PhaseRoll's free plan includes two active Phases with photo and video memories and Behind the Memory stories in text or voice.",
      },
      {
        question: "Can I add voice notes to my photos?",
        answer:
          "Yes, in a few apps. PhaseRoll lets you record a voice story behind each individual photo or video. Day One, Journey, Diarium, and Apple Journal let you add audio to a journal entry rather than to a specific photo.",
      },
      {
        question: "Is Day One worth it for photo journaling?",
        answer:
          "Day One is a mature, cross-platform journal with strong export and printed books, and its paid plan allows many media files per entry. It is entry-first and date-based, so it suits daily writers more than people who want their photos organized into albums or life chapters.",
      },
      {
        question: "What is the difference between a photo journal app and Google Photos or Apple Photos?",
        answer:
          "Photo libraries store and search your pictures. A photo journal app keeps the context: what happened, who was there, and how it felt. Many people use both, storing everything in their library and curating the moments that matter into a photo album journal.",
      },
    ],
  },
  {
    slug: "photo-album-journal-baby-couple-travel-memories",
    title:
      "Why a Photo Album Journal Is the Best Way to Keep Newborn, Couple, and Travel Memories",
    seoTitle: "Photo Album Journal for Baby, Couple & Travel Memories",
    description:
      "Why a photo album journal beats a camera roll for your baby's first year, your relationship, and your travels, backed by memory research, with prompts and ideas for each chapter.",
    excerpt:
      "Your camera roll keeps the pictures. A photo album journal keeps the story. Here's why it's the right format for a baby's first year, a relationship, and a trip, with prompts for each.",
    category: "Guide",
    keywords: [
      "photo album journal",
      "baby memory book app",
      "newborn journal",
      "baby's first year journal",
      "couple memory book",
      "relationship journal app",
      "travel photo journal",
      "travel journal app",
      "digital memory book",
    ],
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    readingMinutes: 10,
    image: "/screenshots/example-diary.png",
    imageAlt: "A PhaseRoll Phase diary with photos and the story behind them",
    faq: [
      {
        question: "Is a digital baby memory book better than a paper baby book?",
        answer:
          "A paper baby book is lovely, but it only works if you sit down to fill it in, and its pages run out. A digital baby memory book lives on the phone that already holds your photos, so you can add a moment in seconds, include video and voice, and print a book later if you want one.",
      },
      {
        question: "What should I write in a newborn journal?",
        answer:
          "Write the details photos can't hold: what the night felt like, the sound they made, who visited, what you were worried about, and what made you laugh. A sentence or a 20-second voice note per photo is enough.",
      },
      {
        question: "What is a good way for couples to keep memories together?",
        answer:
          "Create one chapter per meaningful period, such as how you met, your first year, moving in, the wedding, or a big trip. Add photos as they happen and attach a line or a voice note about why each moment mattered, so your shared story stays in one place instead of scattered across two camera rolls.",
      },
      {
        question: "How do I make a travel photo journal on my phone?",
        answer:
          "Create a chapter for the trip, add photos and videos each day, and capture a few words or a voice note while the day is still fresh. A photo album journal arranges everything day by day so the trip reads like a story when you get home.",
      },
      {
        question: "What is the best app for a photo album journal?",
        answer:
          "Look for an app that groups photos into albums or chapters, lets you attach text or voice to individual photos, keeps your media private, and makes it easy to add something in seconds. PhaseRoll was built around exactly that idea.",
      },
    ],
  },
  {
    slug: "how-to-create-your-own-photo-journal",
    title: "How to Create Your Own Photo Journal (Paper or Digital)",
    seoTitle: "How to Create Your Own Photo Journal: 8 Easy Steps",
    description:
      "A step-by-step guide to making your own photo journal: what supplies you need, how to print and attach photos safely, what to write, and how to make a digital photo album journal on your phone with PhaseRoll.",
    excerpt:
      "Supplies, printing, layout, captions, and keepsakes, step by step. Plus how to make the same photo album journal on your phone in minutes.",
    category: "Guide",
    keywords: [
      "how to make a photo journal",
      "how to create a photo journal",
      "DIY photo album journal",
      "photo journal ideas",
      "scrapbook photo journal",
      "photo album journal",
      "digital photo journal",
      "how to make a photo album",
    ],
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    readingMinutes: 9,
    image: "/blog/how-to-create-your-own-photo-journal/photo-journal-spread.jpg",
    imageAlt:
      "An open photo journal with prints, polaroids, washi tape, dried flowers, and tulips on a wooden table",
    faq: [
      {
        question: "What do I need to make a photo journal?",
        answer:
          "A journal or scrapbook with sturdy acid-free pages, printed photos, photo corners or acid-free glue, and a fine archival pen. Washi tape, stickers, and an envelope for keepsakes are optional extras.",
      },
      {
        question: "What size photos are best for a photo journal?",
        answer:
          "Standard 4x6 inch prints fill a page, while wallet prints, 3.5x5 inch prints, or instant film like Instax Mini leave room to write beside each photo. Matte prints are easier to write near and resist fingerprints.",
      },
      {
        question: "How do I attach photos without damaging them?",
        answer:
          "Use photo corners so the print never touches adhesive, or acid-free, photo-safe glue and tape. Avoid rubber cement, ordinary pressure-sensitive tape, and magnetic self-adhesive album pages.",
      },
      {
        question: "What should I write in a photo journal?",
        answer:
          "Write what the photo can't show: what happened just before it, what you could hear, what someone said, and how you felt. Add the date and place on every page. One or two honest sentences per photo is enough.",
      },
      {
        question: "Can I make a photo journal on my phone?",
        answer:
          "Yes. A photo album journal app like PhaseRoll lets you group photos and videos into chapters called Phases and attach a few words or a voice note to each one, so you can build a photo journal as life happens instead of in one long craft session.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
