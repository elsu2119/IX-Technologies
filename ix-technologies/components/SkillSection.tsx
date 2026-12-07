

const SKILLS = [
  {
    number: "01",
    title: "WEB DEVELOPMENT",
    description:
      "Building high-performance, scalable web applications using modern frameworks and best practices.",
    icon: (
      <svg
        className="h-9 w-9 stroke-white"
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <rect x="6" y="8" width="36" height="32" rx="4" />
        <path
          d="M19 19L13 24L19 29"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 19L35 24L29 29"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "UI/UX DESIGN",
    description:
      "Crafting intuitive and visually stunning user experiences that engage and delight users.",
    icon: (
      <svg
        className="h-9 w-9 stroke-white"
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <path
          d="M24 7C14.059 7 6 14.163 6 23c0 5.523 3.582 9 8.5 9h2.25c2.071 0 3.75 1.679 3.75 3.75 0 2.899 2.351 5.25 5.25 5.25C35.418 41 42 33.837 42 25c0-9.941-8.059-18-18-18Z"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="20" r="2" fill="#ffffff" stroke="none" />
        <circle cx="25" cy="15" r="2" fill="#ffffff" stroke="none" />
        <circle cx="32" cy="21" r="2" fill="#ffffff" stroke="none" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "MOBILE SOLUTIONS",
    description:
      "Developing cross-platform mobile apps that provide seamless performance on iOS and Android.",
    icon: (
      <svg
        className="h-9 w-9 stroke-white"
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <rect x="14" y="6" width="20" height="36" rx="3.5" />
        <circle cx="24" cy="36.5" r="1.5" fill="#ffffff" stroke="none" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "BRAND STRATEGY",
    description:
      "Defining unique brand identities that resonate with your target audience and stand out.",
    icon: (
      <svg
        className="h-9 w-9 stroke-white"
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <path
          d="M34 11L16 18H10C8.343 18 7 19.343 7 21v6c0 1.657 1.343 3 3 3h4l2 10h5l-1.5-10L34 37V11Z"
          strokeLinejoin="round"
        />
        <path
          d="M34 16c2.5 1.8 4 4.7 4 8s-1.5 6.2-4 8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function SkillSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      {/* Overlapping Banner: SKILL over DON'T LIMIT */}
      <div className="mb-16 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          <h2 className="select-none font-[family-name:var(--font-montserrat)] text-6xl font-black uppercase leading-none tracking-tight text-white sm:text-8xl md:text-[120px]">
            SKILL
          </h2>

          <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center">
            <span className="relative whitespace-nowrap font-[family-name:var(--font-montserrat)] text-base font-black uppercase tracking-[0.14em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-2xl md:text-3xl">
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-[48%] -z-10 h-[72%] w-[62%] -translate-y-1/2 bg-gradient-to-r from-[#dc2626] via-[#991b1b]/80 to-transparent"
              />
              DON&apos;T LIMIT
            </span>
          </div>
        </div>
      </div>

      {/* 4-Column Numbered Skill Grid */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((item) => (
          <div key={item.number} className="flex flex-col items-start">
            <span className="mb-3 font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-white">
              {item.number}
            </span>

            <div className="mb-5">{item.icon}</div>

            <h3 className="mb-3 font-[family-name:var(--font-montserrat)] text-base font-black uppercase tracking-wide text-white">
              {item.title}
            </h3>

            <p className="text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              {item.description}
            </p>
            

         
              <span>READ MORE</span>
              <span className="text-sm font-normal leading-none">+</span>
            
          </div>
        ))}
      </div>
    </section>
  );
}