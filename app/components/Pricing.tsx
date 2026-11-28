import { MARKET_PRICING, type PricingMarket } from "../pricing";

type Feature = {
  name: string;
  description?: string;
  comingSoon?: boolean;
};

type Plan = {
  name: string;
  price: string;
  cadence: string;
  equivalent?: string;
  features: Feature[];
  badge?: string;
  featured?: boolean;
};

function proFeatures(memoryBookPrice: string): Feature[] {
  return [
    { name: "Everything in Free" },
    {
      name: "Nostalgic Camera Styles",
      description: "Dad's Camcorder, Kodak Gold, and Disposable",
    },
    { name: "Unlimited Phases and sub-phases" },
    {
      name: "Journal entries",
      description: "Keep the thoughts and feelings your photos can't capture.",
    },
    {
      name: "Milestones",
      description: "Mark the firsts, little wins, and turning points in each chapter.",
    },
    {
      name: "Chapter goals",
      description: "Set few intentions for your chapter and choose by when you want to make them happen.",
    },
    {
      name: "Weekly reflections",
      description:
        "Revisit the week's memories and answer in text or voice. Add a mood if you like.",
    },
    {
      name: "Future Capsules",
      description: "Send someone a note or voice message for a future day.",
    },
    {
      name: "Five Phase Recaps each month",
      description: "Revisit a chapter through a short recap of its memories.",
      comingSoon: true,
    },
    {
      name: "Shared Phases",
      description:
        "Invite another PhaseRoll user into a specific Phase so you can contribute together.",
      comingSoon: true,
    },
    {
      name: "Phase Memory Books",
      description:
        `Turn a completed Phase into a designed story with captions, milestones, transcripts, and quotes. Permanent copies are just ${memoryBookPrice}.`,
      comingSoon: true,
    },
    { name: "Bring your own cloud", comingSoon: true },
  ];
}

function plansForMarket(market: PricingMarket): Plan[] {
  const pricing = MARKET_PRICING[market];

  return [
    {
      name: "Free",
      price: pricing.free,
      cadence: "forever",
      features: [
        { name: "Two active Phases" },
        { name: "Photo and video memories" },
        { name: "Behind the Memory, in text or voice" },
        {
          name: "Monthly recaps",
          description: "A collage of your photos from each month.",
        },
        {
          name: "Camera Styles",
          description: "Original and Everyday Film",
        },
      ],
    },
    {
      name: "Pro monthly",
      price: pricing.proMonthly,
      cadence: "per month",
      features: proFeatures(pricing.memoryBook),
    },
    {
      name: "Pro annual",
      price: pricing.proAnnual,
      cadence: "per year",
      equivalent: pricing.proAnnualEquivalent,
      features: proFeatures(pricing.memoryBook),
      badge: "Best value",
      featured: true,
    },
  ];
}

type PricingProps = {
  market: PricingMarket;
};

export function Pricing({ market }: PricingProps) {
  const pricing = MARKET_PRICING[market];
  const plans = plansForMarket(market);

  return (
    <section
      className="frame pricing-frame on-ink"
      aria-labelledby="pricing-title"
    >
      <div className="frame__inner">
        <div className="pricing__intro">
          <h2 className="display-l" id="pricing-title">
            A plan for every <span className="em">budget.</span>
          </h2>
          <p className="body measure-52">
            Photos, videos, the stories behind them, and monthly recaps are
            free. Go Pro for
            sub-phases, journals, milestones, chapter goals, weekly reflections,
            Future Capsules, and nostalgic Camera Styles.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`price-card${plan.featured ? " price-card--featured" : ""}`}
              key={plan.name}
            >
              <div className="price-card__topline">
                <h3 className="price-card__name">{plan.name}</h3>
                {plan.badge ? (
                  <span className="price-card__badge">{plan.badge}</span>
                ) : null}
              </div>
              <p className="price-card__price">
                {plan.price}
                <span>
                  {plan.cadence}
                  {plan.equivalent ? ` · ${plan.equivalent}` : ""}
                </span>
              </p>
              <ul className="price-card__features">
                {plan.features.map((feature) => (
                  <li key={feature.name}>
                    <span className="price-card__feature-copy">
                      <span className="price-card__feature-heading">
                        <span>{feature.name}</span>
                        {feature.comingSoon ? (
                          <span className="price-card__feature-badge">
                            Coming soon
                          </span>
                        ) : null}
                      </span>
                      {feature.description ? (
                        <span className="price-card__feature-description">
                          {feature.description}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article className="roll-call-offer" id="roll-call">
          <div className="roll-call-offer__story">
            <span className="roll-call-offer__label">
              Roll Call · Separate purchase
            </span>
            <h3 className="roll-call-offer__title">
              See the day through <span className="em">everyone&rsquo;s</span>{" "}
              eyes.
            </h3>
            <p>
              Create one shared album for an event and send guests a link.
              Everyone can add photos, videos, and meaning behind them, so every memory stays
              together in one place.
            </p>
          </div>
          <div className="roll-call-offer__terms">
            <div className="roll-call-offer__stubhead">
              <span>Admit up to 50</span>
              <span>No. PR-001</span>
            </div>
            <p className="roll-call-offer__price">
              {pricing.rollCall} <span>per event</span>
            </p>
            <p>
              Up to 50 contributors. Photos, videos, and voice notes. Guests
              join free. A separate one-time purchase, not included in Pro.
            </p>
            <span className="roll-call-offer__barcode" aria-hidden="true" />
          </div>
        </article>
      </div>
    </section>
  );
}