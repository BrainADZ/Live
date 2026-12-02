/* eslint-disable @next/next/no-img-element */
"use client";

import brands from "@/data/product-client-brands.json";

type Brand = { name: string; logo: string };

// Product landing pages use their own fixed client logo list.
export default function ProductClientCarousel({
  heading,
  contentClassName,
  landingPage = false,
}: {
  heading?: string;
  contentClassName?: string;
  landingPage?: boolean;
}) {
  const isLoading = false;
  return (
    <>
      <section className="py-6 md:py-8 lg:py-10 relative overflow-hidden bg-white">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#193175]/5 blur-3xl" />
          <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#193175]/5 blur-3xl" />
        </div>

        <div
          className={
            contentClassName
              ? `relative ${contentClassName}`
              : "relative mx-auto max-w-475 px-5 md:px-4 lg:px-12"
          }
        >
          {/* Section header */}
          <div
            className={
              landingPage
                ? "mb-10 border-b border-[#161616]/10 pb-8"
                : "mb-14 grid gap-8 border-b border-[#161616]/10 pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end"
            }
          >
            <div>
              <div
                className={`${
                  landingPage ? "mb-4" : "mb-5"
                } flex items-center gap-3`}
              >
                <span className="h-px w-10 bg-[#193175]" />

                <span className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#193175]">
                  Trusted Partnerships
                </span>
              </div>

              <h2
                className={
                  landingPage
                    ? "max-w-4xl text-3xl font-semibold leading-tight text-[#17243b] md:text-5xl"
                    : "max-w-xl text-[36px] font-normal leading-[1.08] tracking-[-0.035em] text-[#161616] md:text-[48px] lg:text-[56px]"
                }
              >
                {heading ? (
                  heading
                ) : (
                  <>
                    Brands That Trust
                    <span className="text-[#193175]"> BrainADZ Live.</span>
                  </>
                )}
              </h2>
            </div>

            <div className={landingPage ? "mt-4" : "lg:pb-2"}>
              <p
                className={
                  landingPage
                    ? "max-w-3xl text-base leading-7 text-slate-600 md:text-lg"
                    : "max-w-2xl text-[15px] font-light leading-7 text-[#161616]/60 md:text-[17px]"
                }
              >
                We collaborate with forward-thinking businesses to build digital
                experiences, intelligent platforms, and technology solutions
                designed for real-world impact.
              </p>
            </div>
          </div>

          {/* Loading state */}
          {isLoading && (
            <div className="flex items-center overflow-hidden">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-30 w-55 shrink-0 items-center justify-center border-r border-[#161616]/8 px-10 md:h-35 md:w-65"
                >
                  <div className="h-10 w-32 animate-pulse rounded-md bg-[#161616]/5" />
                </div>
              ))}
            </div>
          )}

          {/* Brand carousel */}
          {!isLoading && brands.length > 0 && (
            <div className="brand-carousel relative overflow-hidden">
              {/* Left fade */}
              <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-16 bg-linear-to-r from-white to-transparent md:w-32 lg:w-44" />

              {/* Right fade */}
              <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-16 bg-linear-to-l from-white to-transparent md:w-32 lg:w-44" />

              <div className="brand-track">
                {/* First brand group */}
                <div className="brand-list">
                  {brands.map((brand, index) => (
                    <BrandItem
                      key={`first-${brand.logo}-${index}`}
                      brand={brand}
                    />
                  ))}
                </div>

                {/* Duplicate group for seamless infinite loop */}
                <div className="brand-list" aria-hidden="true">
                  {brands.map((brand, index) => (
                    <BrandItem
                      key={`second-${brand.logo}-${index}`}
                      brand={brand}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && brands.length === 0 && (
            <div className="flex min-h-32.5 items-center justify-center border-y border-[#161616]/10">
              <p className="text-[14px] font-light text-[#161616]/50">
                Brand logos will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      <style jsx>{`
        .brand-carousel {
          width: 100%;
          overflow: hidden;
        }

        .brand-track {
          display: flex;
          width: max-content;
          min-width: max-content;
          align-items: center;

          animation: brandScroll 35s linear infinite !important;
          animation-play-state: running !important;

          will-change: transform;
        }

        .brand-list {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          width: max-content;
        }

        .brand-carousel:hover .brand-track {
          animation-play-state: paused !important;
        }

        .brand-item,
        .brand-item img,
        .brand-item span {
          transition-property: background-color, border-color, box-shadow, color,
            filter, opacity, transform !important;
          transition-duration: 300ms !important;
          transition-timing-function: ease !important;
        }

        .brand-item:hover {
          background: rgba(25, 49, 117, 0.05);
          border-color: rgba(25, 49, 117, 0.2);
          box-shadow: inset 0 -2px 0 rgba(25, 49, 117, 0.75);
        }

        @keyframes brandScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }

          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (max-width: 768px) {
          .brand-track {
            animation-duration: 20s !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-track {
            animation: none !important;
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>
    </>
  );
}

function BrandItem({ brand }: { brand: Brand }) {
  return (
    <div className="brand-item group flex h-30 w-55 shrink-0 items-center justify-center border-r border-[#161616]/8 px-10 md:h-35 md:w-65">
      <img
        src={brand.logo}
        alt={`${brand.name} logo`}
        loading="lazy"
        decoding="async"
        className="max-h-11.5 max-w-35 object-contain opacity-100 transition-all duration-500 group-hover:scale-105 group-hover:opacity-50 group-hover:grayscale md:max-h-13 md:max-w-40"
        onError={(event) => {
          event.currentTarget.style.display = "none";

          const fallback = event.currentTarget
            .nextElementSibling as HTMLSpanElement | null;

          if (fallback) {
            fallback.style.display = "block";
          }
        }}
      />

      {/* Fallback brand name */}
      <span className="hidden text-center text-[20px] font-medium tracking-[-0.02em] text-[#161616]/45 transition-colors duration-300 group-hover:text-[#193175]">
        {brand.name}
      </span>
    </div>
  );
}
