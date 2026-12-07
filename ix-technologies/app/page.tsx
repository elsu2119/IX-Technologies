import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import SkillSection from "@/components/SkillSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const SOFTWARE_SERVICES = [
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
      "High-end web systems built with scalability and speed in mind, using the latest technologies.",
  },
  {
    number: "03.",
    title: "E-COMMERCE",
    description:
      "Complete shopping experiences that turn visitors into loyal customers with secure and smooth interfaces.",
  },
  {
    number: "04.",
    title: "ERP",
    description:
      "Robust Enterprise Resource Planning solutions to streamline your business processes and data management.",
  },
];

const GRAPHICS_SERVICES = [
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
];

const MARKETING_SERVICES = [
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
  },
];

export default function Home() {
  return (
    <div className="bg-agency-theme min-h-screen text-white">
      {/* ================= NAVBAR ================= */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-12">
        {/* Custom Wireframe IX Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="IX Home">
          <svg
            width="42"
            height="28"
            viewBox="0 0 60 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#dc3535]"
          >
            <rect
              x="2"
              y="4"
              width="8"
              height="32"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="2"
              y1="4"
              x2="10"
              y2="36"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="10"
              y1="4"
              x2="2"
              y2="36"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M18 4H27L38 20L49 4H58L43 20L58 36H49L38 20L27 36H18L33 20L18 4Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300 md:flex">
          <Link href="#home" className="transition hover:text-white">
            Home
          </Link>
          <Link href="#services" className="transition hover:text-white">
            Service
          </Link>
          <Link href="#projects" className="transition hover:text-white">
            Projects
          </Link>
          <Link href="#contact" className="transition hover:text-white">
            Contact Us
          </Link>
        </nav>

        {/* Make Order CTA */}
        <Link
  href="/order"
  className="btn-red-glow rounded px-6 py-3 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.18em] text-white"
>
  Make Order
</Link>
      </header>

      {/* ================= HERO SECTION ================= */}
      <main>
        <section
          id="home"
          className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-14 pb-24 text-center md:pt-20"
        >
          <span className="mb-5 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.35em] text-[#dc3535]">
            Passionate
          </span>

          <h1 className="font-[family-name:var(--font-montserrat)] text-4xl font-black uppercase leading-[1.06] tracking-tight sm:text-6xl md:text-[76px]">
            <span className="block text-white">We Code Your</span>
            <span className="block text-white">Dreams To</span>
            <span className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Shape Your
            </span>
            <span className="block bg-gradient-to-b from-zinc-300 to-zinc-600 bg-clip-text text-transparent">
              Future
            </span>
          </h1>

          {/* Hero Buttons */}
          <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
            <Link
              href="#contact"
              className="btn-red-glow flex h-14 w-52 items-center justify-center rounded font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] text-white"
            >
              Get Creative
            </Link>

            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              OR
            </span>

            <Link
              href="#services"
              className="flex h-14 w-52 items-center justify-center rounded border border-white/15 bg-white/[0.03] font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:border-white/35 hover:bg-white/[0.07]"
            >
              Explore Now
            </Link>
          </div>

          {/* Let's Start + Social Links */}
          <div className="mt-20 flex flex-col items-center">
            <span className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
              Let&apos;s Start
            </span>
            <div className="flex flex-wrap justify-center gap-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#dc3535]"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#dc3535]"
              >
                Instagram
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#dc3535]"
              >
                Telegram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#dc3535]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* ================= AREA OF EXPERTISE ================= */}
        <section
          id="services"
          className="mx-auto max-w-6xl px-6 py-20 md:px-10"
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="mb-2 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.3em] text-[#dc3535]">
              Exploration
            </span>
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-black uppercase tracking-wide sm:text-5xl">
              AREA OF <span className="text-[#dc3535]">EXPERTISE</span>
            </h2>
          </div>

          {/* Category 1: SOFTWARE */}
          <div className="mb-20">
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-black uppercase tracking-[0.14em] text-white sm:text-3xl">
              SOFTWARE
            </h3>
            <div className="mt-3 mb-10 h-[3px] w-11 bg-[#dc3535]" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SOFTWARE_SERVICES.map((service) => (
                <ServiceCard key={service.number} {...service} />
              ))}
            </div>
          </div>

          {/* Category 2: GRAPHICS */}
          <div className="mb-20">
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-black uppercase tracking-[0.14em] text-white sm:text-3xl">
              GRAPHICS
            </h3>
            <div className="mt-3 mb-10 h-[3px] w-11 bg-[#dc3535]" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {GRAPHICS_SERVICES.map((service) => (
                <ServiceCard key={service.number} {...service} />
              ))}
            </div>
          </div>

          {/* Category 3: MARKETING */}
          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-black uppercase tracking-[0.14em] text-white sm:text-3xl">
              MARKETING
            </h3>
            <div className="mt-3 mb-10 h-[3px] w-11 bg-[#dc3535]" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MARKETING_SERVICES.map((service) => (
                <ServiceCard key={service.number} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROJECTS & CREATIVE ENERGY SECTION ================= */}
        <section
          id="projects"
          className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-20 pb-32 text-center"
        >
          {/* Projects / Don't Limit Overlapping Banner */}
          

          {/* Overlapping Display Headline */}
          <div className="relative flex items-center justify-center">
            <h2
              aria-hidden="true"
              className="select-none font-[family-name:var(--font-montserrat)] text-[56px] font-black uppercase leading-none tracking-tight text-white sm:text-[96px] md:text-[132px]"
            >
              CREATIVE
            </h2>

            {/* Foreground Overlay Badge */}
            <div className="absolute flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-lg font-extrabold uppercase tracking-[0.14em] sm:text-2xl md:text-3xl">
              <span className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                PASSIONATE
              </span>
              <span className="bg-[#dc3535]/90 px-2.5 py-0.5 text-white shadow-lg">
                ENERGY
              </span>
            </div>
          </div>

          {/* Description Copy */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            IX Technologies is a creative powerhouse dedicated to transforming
            your digital vision into reality. We specialize in bespoke software
            solutions, cutting-edge designs, and strategic marketing that drives
            success and growth for your business worldwide.
          </p>

          {/* Pill CTA Button */}
          <div id="contact" className="mt-16 flex justify-center">
            <Link
              href="#home"
              className="btn-red-glow inline-flex items-center gap-2 rounded-full px-9 py-4 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.2em] text-white"
            >
              Discover Now <span className="text-sm leading-none">+</span>
            </Link>
          </div>

          {/* Decorative Bottom-Right Crimson Pixel Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-6 hidden grid-cols-6 gap-0 opacity-75 sm:grid"
          >
            {/* Row 1 */}
            <div className="h-7 w-7" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#7f1d1d]" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            {/* Row 2 */}
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#b91c1c]" />
            <div className="h-7 w-7 bg-[#7f1d1d]" />
            <div className="h-7 w-7" />
            {/* Row 3 */}
            <div className="h-7 w-7 bg-[#7f1d1d]" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            <div className="h-7 w-7 bg-[#7f1d1d]" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            {/* Row 4 */}
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            <div className="h-7 w-7 bg-[#7f1d1d]" />
            <div className="h-7 w-7" />
            <div className="h-7 w-7 bg-[#991b1b]" />
            <div className="h-7 w-7 bg-[#7f1d1d]" />
          </div>
          <div className="mb-20 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <h2 className="select-none font-[family-name:var(--font-montserrat)] text-5xl font-black uppercase leading-none tracking-tight text-white sm:text-7xl md:text-[108px]">
                PROJECTS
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
        </section>
      </main>
      <SkillSection />
      <ContactSection/>
      <Footer />
    </div>
  );
}