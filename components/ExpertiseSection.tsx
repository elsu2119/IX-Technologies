type ExpertiseCardItem = {
  number: string;
  title: string;
  description: string;
  highlighted?: boolean;
};

type ExpertiseCategory = {
  heading: string;
  items: ExpertiseCardItem[];
};

const CATEGORIES: ExpertiseCategory[] = [
  {
    heading: "SOFTWARE",
    items: [
      {
        number: "01.",
        title: "MOBILE APP",
        description:
          "Innovative mobile solutions for iOS and Android, focusing on seamless performance and user engagement.",
      },
      {
        number: "02.",
        title: "WEB APPLICATION",
        description:
          "High-performance web apps built with scalability and speed in mind, using the latest technologies.",
      },
      {
        number: "03.",
        title: "E-COMMERCE",
        description:
          "Complete shopping experiences designed to turn visitors into loyal customers with secure and smooth interfaces.",
      },
      {
        number: "04.",
        title: "ERP",
        description:
          "Robust Enterprise Resource Planning solutions to streamline your business operations and data management.",
      },
    ],
  },
  {
    heading: "GRAPHICS",
    items: [
      {
        number: "05.",
        title: "UI / UX DESIGN",
        description:
          "User-centric designs that are not only visually stunning but also intuitively functional.",
      },
      {
        number: "06.",
        title: "WEB DESIGN",
        description:
          "Captivating and responsive website layouts tailored to reflect your brand's unique identity.",
      },
    ],
  },
  {
    heading: "MARKETING",
    items: [
      {
        number: "07.",
        title: "GOOGLE ADS",
        description:
          "Strategic advertising campaigns designed to boost visibility and maximize your return on investment.",
      },
      {
        number: "08.",
        title: "BRANDING",
        description:
          "Developing cohesive and memorable brand identities that resonate with your target audience.",
      },
      {
        number: "09.",
        title: "SOCIAL MEDIA",
        description:
          "Dynamic social media management to grow your community and strengthen your online presence.",
        highlighted: true,
      },
    ],
  },
];

export function ExpertiseSection() {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32"
    >
      {/* Section Header */}
      <div className="mb-16">
        <p className="text-[11px] font-bold tracking-[0.32em] text-[#EF4444] uppercase">
          EXPLORATION
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl md:text-6xl">
          AREA OF <span className="text-[#DC2626]">EXPERTISE</span>
        </h2>
      </div>

      {/* Category Groups */}
      <div className="space-y-20">
        {CATEGORIES.map((category) => (
          <div key={category.heading}>
            <div className="mb-8">
              <h3 className="text-2xl font-extrabold tracking-wide text-white uppercase sm:text-3xl">
                {category.heading}
              </h3>
              <div className="mt-3 h-[3px] w-12 bg-[#DC2626]" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <article
                  key={item.number}
                  style={{
                    background: item.highlighted
                      ? "linear-gradient(155deg, rgba(127, 29, 29, 0.34) 0%, rgba(20, 10, 12, 0.92) 65%, rgba(12, 12, 14, 0.96) 100%)"
                      : "linear-gradient(155deg, rgba(24, 24, 27, 0.72) 0%, rgba(12, 12, 14, 0.92) 70%)",
                  }}
                  className={`relative min-h-[235px] overflow-hidden rounded-xl border p-8 transition-colors duration-200 ${
                    item.highlighted
                      ? "border-red-500/30 hover:border-red-400/50"
                      : "border-white/[0.08] hover:border-white/[0.16]"
                  }`}
                >
                  {/* Top Crimson Accent Line on Highlighted Card */}
                  {item.highlighted && (
                    <div className="absolute inset-x-0 top-0 h-[3px] bg-[#EF4444]" />
                  )}

                  {/* Watermark Number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none text-7xl font-extrabold tracking-tighter md:text-8xl ${
                      item.highlighted
                        ? "text-red-500/15"
                        : "text-white/[0.045]"
                    } absolute right-5 top-1/2 -translate-y-1/2`}
                  >
                    {item.number}
                  </span>

                  {/* Card Content */}
                  <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
                    <h4 className="text-lg font-extrabold tracking-[0.06em] text-white uppercase sm:text-xl">
                      {item.title}
                    </h4>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}