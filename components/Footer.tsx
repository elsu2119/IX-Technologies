import Link from "next/link";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        className="h-4 w-4 stroke-current"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://telegram.org",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.2 4.4 2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-.3 4.8c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.6Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4.8 10h3.4v10H4.8V10Zm5.6 0h3.2v1.4h.1c.4-.8 1.5-1.7 3.2-1.7 3.4 0 4 2.2 4 5.1V20h-3.4v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V20h-3.4V10Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-gradient-to-r from-[#09090b] via-[#110a0b] to-[#240c0d] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Wireframe IX Logo + Description + Social Icons */}
          <div className="lg:col-span-4">
            <Link
              href="#home"
              aria-label="IX Technologies Home"
              className="inline-block"
            >
              <svg
                width="138"
                height="86"
                viewBox="0 0 150 94"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                {/* Left Vertical Bar ("I") with Wireframe Nodes */}
                <rect
                  x="3"
                  y="4"
                  width="24"
                  height="86"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <line
                  x1="3"
                  y1="4"
                  x2="27"
                  y2="34"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="27"
                  y1="4"
                  x2="3"
                  y2="34"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="3"
                  y1="34"
                  x2="27"
                  y2="62"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="27"
                  y1="34"
                  x2="3"
                  y2="62"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="3"
                  y1="62"
                  x2="27"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="27"
                  y1="62"
                  x2="3"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="15" cy="19" r="3.5" fill="currentColor" />
                <circle cx="15" cy="48" r="3.5" fill="currentColor" />
                <circle cx="15" cy="76" r="3.5" fill="currentColor" />

                {/* Right Geometric "X" with Wireframe Nodes */}
                <path
                  d="M38 4H63L91 38L119 4H144L105 47L144 90H119L91 56L63 90H38L77 47L38 4Z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <line
                  x1="50"
                  y1="4"
                  x2="91"
                  y2="47"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="132"
                  y1="4"
                  x2="91"
                  y2="47"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="50"
                  y1="90"
                  x2="91"
                  y2="47"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="132"
                  y1="90"
                  x2="91"
                  y2="47"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="67" cy="22" r="4" fill="currentColor" />
                <circle cx="115" cy="22" r="4" fill="currentColor" />
                <circle cx="91" cy="47" r="4.5" fill="currentColor" />
                <circle cx="67" cy="72" r="4" fill="currentColor" />
                <circle cx="115" cy="72" r="4" fill="currentColor" />
              </svg>
            </Link>

            <p className="mt-5 max-w-xs text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              Empowering businesses through digital excellence. We provide
              comprehensive IT and marketing solutions tailored to your unique
              needs, helping you scale and succeed in the digital era.
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-[#dc3535] hover:bg-[#dc3535] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-extrabold tracking-wide text-white">
              Links
            </h3>
            <ul className="mt-5 space-y-3.5 text-xs text-zinc-200 sm:text-[13px]">
              <li>
                <Link href="#home" className="transition hover:text-[#dc3535]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="transition hover:text-[#dc3535]"
                >
                  Service
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="transition hover:text-[#dc3535]"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="transition hover:text-[#dc3535]"
                >
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Address */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-extrabold tracking-wide text-white">
              Address
            </h3>
            <div className="mt-5 space-y-3 text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              <p>Adama - Head Office,</p>
              <p>
                EMAIL US:{" "}
                <a
                  href="mailto:ixsolutions01@gmail.com"
                  className="transition hover:text-[#dc3535]"
                >
                  ixsolutions01@gmail.com
                </a>
              </p>
              <p>
                CALL US:{" "}
                <a
                  href="tel:0910068212"
                  className="transition hover:text-[#dc3535]"
                >
                  0910068212
                </a>{" "}
                /{" "}
                <a
                  href="tel:0922543579"
                  className="transition hover:text-[#dc3535]"
                >
                  0922543579
                </a>{" "}
                /{" "}
                <a
                  href="tel:0962018602"
                  className="transition hover:text-[#dc3535]"
                >
                  0962018602
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Adama Map Location */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-extrabold tracking-wide text-white">
                Location
              </h3>
              <a
                href="https://maps.google.com/?q=Adama,Ethiopia"
                target="_blank"
                rel="noreferrer"
                className="font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#dc3535] transition hover:text-[#ef4444]"
              >
                Open Map →
              </a>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-[#7f1d1d]/40 bg-[#141416] shadow-lg">
              <iframe
                title="IX Technologies Adama Head Office Map"
                src="https://www.google.com/maps?q=Adama,+Ethiopia&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-44 w-full border-0 grayscale invert-[0.9] contrast-[1.1]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-6 text-center text-xs font-semibold tracking-wide text-zinc-200">
          © IX Technologies
        </div>
      </div>
    </footer>
  );
}