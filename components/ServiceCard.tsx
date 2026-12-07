interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
}

export default function ServiceCard({
  number,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-md border border-white/[0.06] bg-white/[0.02] px-8 py-14 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#dc3535]/40 hover:bg-white/[0.04]">
      {/* Giant Background Watermark Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-3 select-none font-[family-name:var(--font-montserrat)] text-[115px] font-black leading-none tracking-tighter text-white/[0.03] transition-colors duration-300 group-hover:text-[#dc3535]/[0.07]"
      >
        {number}
      </span>

      <div className="relative z-10">
        <h3 className="mb-4 font-[family-name:var(--font-montserrat)] text-base font-extrabold uppercase tracking-[0.14em] text-white">
          {title}
        </h3>
        <p className="mx-auto max-w-[260px] text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
          {description}
        </p>
      </div>
    </div>
  );
}