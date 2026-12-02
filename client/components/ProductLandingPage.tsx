/* eslint-disable @next/next/no-img-element */
import ProductEnquiryForm from "@/components/ProductEnquiryForm";
import KioskProducts, { type KioskVariant } from "@/components/KioskProducts";
import ContactEnquiryPopup from "@/components/ContactEnquiryPopup";
import ProductClientCarousel from "@/components/ProductClientCarousel";
import SmartBoardStats from "@/components/ProductStats";
import ERPLocations from "@/app/erp-landing/ERPLocations";
import layout from "@/components/ProductLayout.module.css";
import ProductSectionNav from "@/components/ProductSectionNav";

type Props = {
  title: string;
  description: string;
  image: string;
  heroImage: string;
  thankYouHref: string;
  applications: string[];
  features: string[];
  details: string[][];
  variants: KioskVariant[];
};
export default function ProductLandingPage({
  title,
  description,
  image,
  heroImage,
  thankYouHref,
  applications,
  features,
  variants,
}: Props) {
  const form = () => (
    <ProductEnquiryForm product={title} thankYouHref={thankYouHref} />
  );
  const faqs = [
    [
      "Where can this product be used?",
      `It can be configured for ${applications.join(", ")}.`,
    ],
    [
      "Can the solution be customized?",
      "Branding, software and deployment can be planned around your requirements.",
    ],
    [
      "Can it connect to other systems?",
      "Supported integrations depend on the selected configuration and existing systems.",
    ],
    [
      "How do I select the right setup?",
      "Share your location and workflow with our team to explore suitable options.",
    ],
  ];
  const sectionLinks = [
    { label: "About Us", href: "#about-us" },
    { label: "Our Solutions & Applications", href: "#solutions" },
    { label: "Product in Action", href: "#product-video" },
    { label: "Explore Products", href: "#explore-products" },
    { label: "Contact Us", href: "#talk-to-experts" },
    { label: "FAQs", href: "#faqs" },
  ];
  return (
    <main className="bg-white text-[#17243b]">
      <ProductSectionNav items={sectionLinks} quoteHref="#enquire" />
      <section
        id="home"
        className="relative isolate overflow-hidden py-14 md:py-20"
      >
        <div className="absolute inset-0 bg-[#102654]" />
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className={`${layout.container} relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}
        >
          <div className="text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a9c6ff]">
              Digital Display Solutions
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/90">
              {description}
            </p>
            <a
              href="#enquire"
              className="mt-8 inline-flex rounded-full bg-[#ed2027] px-7 py-3.5 font-semibold text-white"
            >
              Get a Free Quote
            </a>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl md:p-8">
            {form()}
          </div>
        </div>
      </section>
      <section
        id="about-us"
        className={`${layout.container} grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16`}
      >
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              About Us
            </p>
          </div>
          <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
            Making Digital Communication More Interactive
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            BrainADZ Live provides digital display solutions designed to improve
            the way people communicate, present and share information.
          </p>
          <p className="mt-4 leading-8 text-slate-600">{description}</p>
          <a
            href="#lower-enquiry"
            className="mt-8 inline-flex rounded-full bg-[#193175] px-7 py-3.5 font-semibold text-white"
          >
            Know More About Us
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl bg-[#eef3fb]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
      </section>
      <div id="numbers-that-matter">
        <SmartBoardStats />
      </div>
      <section id="product-video" className={`${layout.container} py-20`}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-[#193175]" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
            See the product in action
          </p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
          See How {title} Works
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">{description}</p>
        <div className="mt-9 flex aspect-video max-h-[580px] items-center justify-center rounded-3xl border border-[#d9e3f2] bg-[#eaf0fa] text-center">
          <div>
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#193175] text-3xl text-white">
              ▶
            </span>
            <p className="mt-5 text-xl font-semibold">Product video</p>
            <p className="mt-2 text-slate-600">
              Video will appear here when it is ready.
            </p>
          </div>
        </div>
      </section>
      <KioskProducts
        title={title}
        description={description}
        variants={variants}
        thankYouHref={thankYouHref}
      />
      <div id="trusted-partnerships">
        <ProductClientCarousel
          heading="Trusted by Businesses and Institutions"
          contentClassName={layout.container}
          landingPage
        />
      </div>
      <section id="talk-to-experts" className="bg-[#193175] py-12 text-white">
        <div className={layout.container}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b9ccff]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#b9ccff]">
              Our team is here to help
            </p>
          </div>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            Talk To Our Experts
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Tell us about your space and requirements.
          </p>
          <div className="mx-auto mt-8 grid max-w-[520px] justify-items-center gap-5 sm:grid-cols-2">
            {[
              {
                image: "/team/cops.png",
                name: "Sarthak Raina",
                designation: "Corporate Sale & Project Manager",
              },
              {
                image: "/team/tech.png",
                name: "Anand Upadhyay",
                designation: "Technical Manager",
              },
            ].map((member) => (
              <article
                key={member.name}
                className="h-[250px] w-[250px] overflow-hidden rounded-2xl bg-white text-[#17243b]"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-[165px] w-full object-cover"
                />
                <div className="flex flex-col items-center px-2 py-1.5">
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-xs text-slate-600">{member.designation}</p>
                  <ContactEnquiryPopup
                    product={title}
                    thankYouHref={thankYouHref}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="solutions" className={`${layout.container} py-20`}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-[#193175]" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
            Where it works
          </p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
          Our Solutions and Applications
        </h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {applications.map((item) => (
            <article
              key={item}
              className="rounded-2xl border border-[#dfe6f1] bg-[#f8faff] p-7"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="mt-3 text-slate-600">
                Explore a suitable {title.toLowerCase()} setup for{" "}
                {item.toLowerCase()}.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section id="why-choose-us" className="py-20">
        <div className={layout.container}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              Why Choose BrainADZ Live
            </p>
          </div>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            Technology Solutions Built with Clarity, Reliability, and Scale
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We help businesses move from idea to execution with smart hardware
            and software.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => (
              <article
                key={item}
                className="rounded-2xl border border-[#dfe6f1] bg-[#f8faff] p-5"
              >
                <h3 className="text-lg font-semibold">{item}</h3>
              </article>
            ))}
          </div>
          <a
            href="#talk-to-experts"
            className="mt-9 inline-flex rounded-full bg-[#193175] px-7 py-3.5 font-semibold text-white"
          >
            Talk to Our Product Expert
          </a>
        </div>
      </section>
      <section
        id="faqs"
        className={`${layout.container} grid gap-12 py-20 lg:grid-cols-2`}
      >
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              Common questions
            </p>
          </div>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(([question, answer]) => (
              <details key={question} className="py-5">
                <summary className="cursor-pointer font-semibold">
                  {question}
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div
          id="lower-enquiry"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl lg:sticky lg:top-6 lg:self-start"
        >
          {form()}
        </div>
      </section>
      <footer
        id="our-global-presence"
        aria-label="Our presence"
        className="bg-white text-[#111]"
      >
        <ERPLocations contentClassName={layout.container} landingPage />
      </footer>
    </main>
  );
}
