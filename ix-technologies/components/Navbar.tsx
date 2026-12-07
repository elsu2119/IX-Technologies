import Link from "next/link";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "SERVICE", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT US", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#070709]/70 border-b border-white/[0.04]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        {/* IX Geometric Logo */}
        <Link
          href="#home"
          aria-label="IX Technologies Home"
          className="group flex items-center"
        >
          <svg
            width="44"
            height="34"
            viewBox="0 0 44 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-200 group-hover:scale-105"
          >
            {/* Left 'I' bar */}
            <rect
              x="2"
              y="2"
              width="6"
              height="30"
              stroke="#DC2626"
              strokeWidth="1.6"
            />
            {/* Right 'X' geometry */}
            <path
              d="M14 2H21L26.5 11.5L32 2H39L30.2 16.8L39.5 32H32.3L26.5 22.1L20.7 32H13.5L22.8 16.8L14 2Z"
              stroke="#DC2626"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <line
              x1="17.5"
              y1="2"
              x2="35.5"
              y2="32"
              stroke="#DC2626"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <line
              x1="35.5"
              y1="2"
              x2="17.5"
              y2="32"
              stroke="#DC2626"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
          </svg>
        </Link>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-semibold tracking-[0.22em] text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA */}
        <Link
          href="#contact"
          className="rounded-[5px] bg-[#DC2626] px-5 py-3 text-[11px] font-bold tracking-[0.18em] text-white ix-btn-glow transition-all hover:bg-red-500 active:scale-[0.99]"
        >
          MAKE ORDER
        </Link>
      </div>
    </header>
  );
}