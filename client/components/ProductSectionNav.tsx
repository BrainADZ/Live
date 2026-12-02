/* eslint-disable @next/next/no-img-element */
import layout from "@/components/ProductLayout.module.css";

type NavItem = { label: string; href: string };

export default function ProductSectionNav({
  items,
  quoteHref,
  quoteButtonClassName = "bg-[#193175] hover:bg-[#284b9a]",
}: {
  items: NavItem[];
  quoteHref: string;
  quoteButtonClassName?: string;
}) {
  return (
    <header className="relative z-10 border-b border-slate-200 bg-white">
      <div
        className={`${layout.container} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 lg:flex-nowrap`}
      >
        <img
          src="/logos/logo--22.png"
          alt="BrainADZ Live"
          width={160}
          height={104}
          className="h-12 w-auto shrink-0 sm:h-14"
        />
        <div className="flex w-full min-w-0 items-center justify-end gap-3 lg:w-auto lg:gap-5">
          <nav
            aria-label="Page sections"
            className="flex min-w-0 items-center gap-5 overflow-x-auto whitespace-nowrap py-2 text-xs font-medium text-[#193175] scrollbar-thin lg:gap-4 lg:text-sm xl:gap-6"
          >
            {items.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="shrink-0 transition-colors hover:text-[#ed2027] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193175]"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href={quoteHref}
            className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold text-white transition-colors sm:px-5 sm:py-3 sm:text-sm ${quoteButtonClassName}`}
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}
