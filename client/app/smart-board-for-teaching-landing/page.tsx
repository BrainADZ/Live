"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import ERPLocations from "@/app/erp-landing/ERPLocations";
import ProductClientCarousel from "@/components/ProductClientCarousel";
import SmartBoardEnquiryForm, {
  SmartBoardAboutPopup,
} from "@/components/SmartBoardEnquiryForm";
import SmartBoardHeroCarousel from "@/components/SmartBoardHeroCarousel";
import ContactEnquiryPopup from "@/components/ContactEnquiryPopup";
import ProductSectionNav from "@/components/ProductSectionNav";
import {
  BookOpenText,
  Presentation,
  ListChecks,
  CirclePlay,
  Calculator,
  Clapperboard,
} from "lucide-react";

const containerClass = "box-border mx-auto w-full max-w-[1280px] px-5";
const statsStyles = `
.smart-board-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.smart-board-stats-item::after {
  content: "";
  position: absolute;
  top: 28px;
  right: 0;
  width: 1px;
  height: calc(100% - 56px);
  background: #d8d8d8;
}
.smart-board-stats-item::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 24px;
  width: calc(100% - 48px);
  height: 1px;
  background: #d8d8d8;
}
.smart-board-stats-item:nth-child(2n)::after,
.smart-board-stats-item:nth-last-child(-n + 2)::before {
  display: none;
}
@media (min-width: 1024px) {
  .smart-board-stats-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .smart-board-stats-item:nth-child(2n)::after {
    display: block;
  }
  .smart-board-stats-item:nth-child(4n)::after,
  .smart-board-stats-item:nth-last-child(-n + 4)::before {
    display: none;
  }
}
`;

const solutions = [
  {
    title: "Smart Board for Classroom",
    description:
      "Make classroom teaching more interactive with digital lessons, annotations and visual presentations.",
    icon: "/signage-products/smart-classrooms.svg",
  },
  {
    title: "Smart Boards for Business",
    description:
      "Improve meetings, presentations and brainstorming with interactive digital displays.",
    icon: "/signage-products/corporate-learning.svg",
  },
  {
    title: "Digital Board for Teaching",
    description:
      "Help educators explain concepts using multimedia content and interactive teaching tools.",
    icon: "/signage-products/education-training-spaces.svg",
  },
  {
    title: "Coaching & Training Centres",
    description: "Support visual learning and interactive training sessions.",
    icon: "/signage-products/coaching-centers.svg",
  },
];

const reasons = [
  {
    title: "Interactive Display Options",
    description:
      "Display solutions for different learning and working environments.",
    icon: "/signage-products/professional-digital-display.svg",
  },
  {
    title: "Touch-Based Interaction",
    description: "Make digital content easier to navigate and interact with.",
    icon: "/signage-products/smart-classrooms.svg",
  },
  {
    title: "Requirement-Based Selection",
    description: "Explore suitable display configurations based on your needs.",
    icon: "/signage-products/requirement-based-setup.svg",
  },
  {
    title: "Multiple Applications",
    description: "Support teaching, training, meetings and presentations.",
    icon: "/signage-products/education-training-spaces.svg",
  },
];

const aiFeatures = [
  {
    title: "AI-crafted lesson plans",
    description: "Plan sessions and generate structured lessons in minutes.",
    icon: BookOpenText,
  },
  {
    title: "Generate PPTs with AI",
    description:
      "Turn a topic into a presentation without building slides from scratch.",
    icon: Presentation,
  },
  {
    title: "AI quizzes and homework",
    description: "Create quizzes and homework for your class in a few taps.",
    icon: ListChecks,
  },
  {
    title: "Video and topic summaries",
    description: "Get short summaries to revise the key points of a lesson.",
    icon: CirclePlay,
  },
  {
    title: "Solve maths with AI",
    description: "Work through equations step by step, right on the board.",
    icon: Calculator,
  },
  {
    title: "Ad-free video player",
    description:
      "Play educational videos in class without ads or distractions.",
    icon: Clapperboard,
  },
];

const sectionLinks = [
  { label: "About Us", href: "#about-us" },
  { label: "Our Solutions & Applications", href: "#solutions" },
  { label: "Product in Action", href: "#product-video" },
  { label: "Explore Products", href: "#explore-products" },
  { label: "Contact Us", href: "#talk-to-experts" },
  { label: "FAQs", href: "#faqs" },
];

const faqs = [
  {
    question: "Can a smart board connect to a laptop or external device?",
    answer:
      "Yes, most interactive flat panels support external device connectivity through compatible ports such as HDMI and USB. This allows users to connect laptops and other supported devices for presentations and content display.",
  },
  {
    question: "Does using a smart board require technical knowledge?",
    answer:
      "No advanced technical knowledge is generally required for basic operations. Users can learn common functions such as writing, opening presentations and navigating the display with simple guidance.",
  },
  {
    question:
      "Can an existing classroom projector be replaced with a smart board?",
    answer:
      "Yes, an interactive flat panel can serve as an alternative to a traditional projector and projection screen. The right choice depends on classroom size, viewing requirements and the existing setup.",
  },
  {
    question: "Does a smart board require an internet connection to work?",
    answer:
      "Not necessarily. Basic functions such as displaying content and writing on the screen may work without internet. However, online applications, cloud services and certain content-sharing features may require connectivity.",
  },
  {
    question: "How should an interactive flat panel be maintained?",
    answer:
      "Clean the screen using a soft microfiber cloth and a manufacturer-approved screen cleaner. Avoid harsh chemicals, excessive moisture and sharp objects to protect the display surface.",
  },
  {
    question: "What should I check before purchasing a smart board?",
    answer:
      "Consider screen size, display resolution, touch responsiveness, operating system, connectivity, software compatibility, warranty and after-sales support. Also check whether the selected model supports your intended teaching or business applications.",
  },
];

export default function Page() {
  const productVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = productVideoRef.current;
    const section = video?.closest("section");
    if (!video || !section) return;

    let isVisible = false;
    const playWhenReady = () => {
      if (isVisible && document.visibilityState === "visible" && video.paused) {
        void video.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          playWhenReady();
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    video.addEventListener("canplay", playWhenReady);
    document.addEventListener("visibilitychange", playWhenReady);
    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", playWhenReady);
      document.removeEventListener("visibilitychange", playWhenReady);
      video.pause();
    };
  }, []);

  return (
    <main className="bg-white text-[#17243b]">
      <style dangerouslySetInnerHTML={{ __html: statsStyles }} />
      <title>Smart Board for Teaching | BrainADZ Live</title>
      <meta
        name="description"
        content="Interactive smart boards for classrooms, meeting spaces and smarter collaboration."
      />
      <link rel="canonical" href="/smart-board-for-teaching-landing" />
      <div className="sticky top-0 z-50">
        <ProductSectionNav
          items={sectionLinks}
          quoteHref="#hero-enquiry"
          quoteButtonClassName="bg-[#ed2027] hover:bg-[#c91921]"
        />
      </div>

      {/* 1. Hero */}
      <section
        id="home"
        className="relative isolate overflow-hidden py-14 md:py-20"
      >
        <SmartBoardHeroCarousel />
        <div
          className={`${containerClass} relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16`}
        >
          <div className="text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a9c6ff]">
              Interactive Display Solutions
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[clamp(3rem,4.5vw,4.6rem)]">
              Smart Board for Teaching That Makes Every Lesson More Interactive
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
              Upgrade your classrooms and meeting spaces with interactive smart
              boards designed for better teaching, seamless presentations and
              smarter collaboration.
            </p>
          </div>
          <SmartBoardEnquiryForm
            id="hero-enquiry"
            heading="Let's Find the Right Smart Board for Your Space"
            buttonText="Submit Enquiry"
          />
        </div>
      </section>

      {/* 2. About us */}
      <section
        id="about-us"
        className={`${containerClass} grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16`}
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
          <p className="mt-4 leading-8 text-slate-600">
            Our interactive display solutions bring digital content and
            touch-based interaction together, helping educational institutions
            and businesses create more engaging learning and working
            environments.
          </p>
          <p className="mt-4 mb-8 leading-8 text-slate-600">
            Whether you are upgrading a classroom or setting up a modern
            conference room, we help you explore display solutions suited to
            your requirements.
          </p>
          <SmartBoardAboutPopup />
        </div>
        <div className="overflow-hidden rounded-3xl bg-[#eef3fb]">
          <img
            src="/team/team.webp"
            alt="Interactive teaching display in a learning space"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* 3. Statistics */}
      <div id="numbers-that-matter">
        <SmartBoardStats />
      </div>

      {/* 4. Product video */}
      <section id="product-video" className={`${containerClass} py-20`}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-[#193175]" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
            See the smart board in action
          </p>
        </div>
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
          See How an Interactive Smart Board Changes the Learning Experience
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
          A smart board is more than a display. It brings teaching materials,
          presentations and interactive activities together on one screen.
        </p>
        <div className="mt-9 aspect-video max-h-145 overflow-hidden rounded-3xl border border-[#d9e3f2] bg-[#102654]">
          <video
            ref={productVideoRef}
            controls
            muted
            loop
            playsInline
            preload="auto"
            poster="/landing-page/SmartTeachingBoard.webp"
            aria-label="Smart Board for Teaching product video"
            className="h-full w-full object-contain"
          >
            <source src="/landing-page/SmartTeaching.webm" type="video/webm" />
            Your browser does not support this video.
          </video>
        </div>
      </section>

      {/* 5. AI teaching tools */}
      <section id="ai-teaching-tools" className="bg-white py-16 md:py-20">
        <div className={containerClass}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              AI Teaching Tools
            </p>
          </div>
          <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
            Smarter teaching, simplified by AI
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Spend less time preparing and more time teaching. Plan lessons,
            build presentations and create quizzes from the same smart board you
            teach on.
          </p>
          <a
            href="#hero-enquiry"
            className="mt-8 inline-flex rounded-full bg-[#ed2027] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#c91921]"
          >
            Get a Free Quote
          </a>
          <p className="mt-4 text-sm text-slate-500">
            Available AI features may vary by model and software version.
          </p>

          <div className="mt-9 overflow-hidden rounded-3xl border border-[#2c426c] bg-[#14264a] p-5 text-white shadow-[0_18px_45px_rgba(20,38,74,0.18)] md:p-8">
            <div className="flex items-center gap-3 text-sm text-[#c9d8f5]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ed2027]" />
              AI teaching tools
            </div>
            <div className="mt-5 grid md:grid-cols-2">
              {aiFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="flex gap-4 border-t border-white/15 px-2 py-6 first:border-t-0 md:px-5 md:nth-2:border-t-0 md:odd:border-r md:odd:border-white/15"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff6870]">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-snug">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#c9d8f5]">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Products */}
      <SmartBoardProducts />

      {/* 6. Clients and experts */}
      <div id="trusted-partnerships">
        <ProductClientCarousel
          heading="Trusted by Businesses and Institutions"
          contentClassName={containerClass}
          landingPage
        />
      </div>
      <section
        id="talk-to-experts"
        className="scroll-mt-20 bg-[#193175] py-12 text-white md:py-14"
      >
        <div className={containerClass}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b9ccff]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#b9ccff]">
              Our team is here to help
            </p>
          </div>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Talk To Our Experts
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/80 md:text-lg">
            Tell us about your classroom, institution or meeting space. Our team
            can help you explore a suitable smart board setup.
          </p>
          <div className="mx-auto mt-8 grid max-w-130 justify-items-center gap-5 sm:grid-cols-2">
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
                className="h-62.5 w-62.5 overflow-hidden rounded-2xl bg-white text-[#17243b] shadow-lg"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-41.25 w-full object-cover object-center"
                />
                <div className="flex flex-col items-center px-2 py-1.5">
                  <h3 className="text-base font-semibold leading-5">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-4 text-slate-600">
                    {member.designation}
                  </p>
                  <ContactEnquiryPopup />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Solutions */}
      <section id="solutions" className={`${containerClass} py-20`}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-[#193175]" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
            Where smart boards work
          </p>
        </div>
        <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
          Our Solutions and Applications
        </h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {solutions.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#dfe6f1] bg-[#f8faff] p-7 shadow-sm"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#dbe3f0] bg-white">
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Why choose us */}
      <section id="why-choose-us" className="bg-white py-20 text-[#161616]">
        <div className={containerClass}>
          <div className="mb-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#193175]" />
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
                Why Choose BrainADZ Live
              </p>
            </div>
            <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
              Technology Solutions Built with Clarity, Reliability, and Scale
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
              We help businesses move from idea to execution with smart
              hardware, custom software, automation, and AI-enabled systems.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item) => (
              <article
                key={item.title}
                className="group relative flex min-h-47.5 gap-4 overflow-hidden rounded-2xl border border-[#dfe6f1] bg-[#f8faff] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_60px_rgba(22,22,22,0.07)]"
              >
                <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[#193175]/[0.07] transition duration-300 group-hover:scale-125" />
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#dbe3f0] bg-white">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold leading-snug text-[#262626]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#616161]">
                    {item.description}
                  </p>
                </div>
                <span className="absolute bottom-0 left-0 h-0.75 w-0 bg-[#193175] transition-all duration-500 group-hover:w-full" />
              </article>
            ))}
          </div>
          <a
            href="#talk-to-experts"
            className="mt-9 inline-flex rounded-full bg-[#193175] px-7 py-3.5 font-semibold text-white hover:bg-[#284b9a]"
          >
            Talk to Our Product Expert
          </a>
        </div>
      </section>

      {/* 8. FAQs and lower form */}
      <section
        id="faqs"
        className={`${containerClass} grid gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]`}
      >
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              Common questions
            </p>
          </div>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-7 font-semibold marker:hidden">
                  {faq.question}
                  <span className="float-right text-[#193175] group-open:hidden">
                    +
                  </span>
                  <span className="float-right hidden text-[#193175] group-open:inline">
                    −
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-6 lg:self-start">
          <SmartBoardEnquiryForm
            id="lower-enquiry"
            heading="Let's Find the Right Smart Board for Your Requirements"
            subtext="Share your requirements with us."
            buttonText="Get Your Best Quote"
          />
        </div>
      </section>

      {/* 9. Presence */}
      <footer
        id="our-global-presence"
        aria-label="Our presence"
        className="bg-white text-[#111]"
      >
        <ERPLocations contentClassName={containerClass} landingPage />
      </footer>
    </main>
  );
}
const stats = [
  {
    value: 14,
    label: "Years of Experience",
    description: "In digital display solutions",
  },
  {
    value: 500,
    label: "Clients Served",
    description: "Across different industries",
  },
  {
    value: 1000,
    label: "Projects Completed",
    description: "Across various applications",
  },
  { value: 20, label: "Product Solutions", description: "For modern spaces" },
];

function SmartBoardStats() {
  return (
    <section className="bg-white py-20 text-[#161616]">
      <div className={containerClass}>
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#193175]" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
              Numbers That Matter
            </p>
          </div>
          <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
            Creating Measurable Impact through{" "}
            <span className="text-[#193175]">Technology</span>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
            Our numbers reflect practical technology, reliable execution, and
            the long-term value we create for modern businesses.
          </p>
        </div>
        <div className={`${"smart-board-stats-grid"} bg-white`}>
          {stats.map((item) => (
            <div
              key={item.label}
              className={`${"smart-board-stats-item"} relative flex min-h-51.25 flex-col items-center px-4 pb-8 pt-8 text-center md:min-h-56.25 md:pb-10 md:pt-9 lg:min-h-58.75`}
            >
              <div className="flex items-start justify-center">
                <span className="text-[44px] font-medium leading-none tracking-[-2px] text-[#193175] md:text-[50px] lg:text-[52px]">
                  {item.value}
                </span>
                <span className="ml-0.5 text-[27px] font-medium leading-none text-[#193175] md:text-[31px]">
                  +
                </span>
              </div>
              <p className="mt-12 max-w-65 text-[15px] font-medium leading-[1.4] tracking-[-0.3px] text-[#555555] md:mt-14 md:text-[17px] lg:text-[18px]">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-[#616161] md:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  {
    size: '65"',
    model: "I6501",
    power: "Max 280W",
    weight: "56 kg",
    image: "/landing-page/SmartBoard.webp",
  },
  {
    size: '75"',
    model: "I7501",
    power: "Max 350W",
    weight: "68 kg",
    image: "/landing-page/SmartBoard1.webp",
  },
  {
    size: '86"',
    model: "I8601",
    power: "Max 450W",
    weight: "98 kg",
    image: "/landing-page/SmartBoard2.webp",
  },
];

const features = [
  "4K UHD display with 178° viewing angle",
  "IR touch for finger and passive stylus input",
  "Up to 50 touch points on Android",
  "Android 16 with 8 GB RAM and 128 GB storage",
  "Wireless connection with Wi-Fi 6 and Bluetooth 5.4",
];

const specificationGroups = [
  {
    title: "Display",
    rows: [
      ["Resolution", "3840 × 2160 (4K UHD)"],
      ["Aspect ratio", "16:9"],
      ["Brightness", "450 cd/m²"],
      ["Viewing angle", "178°"],
      ["Colours", "1.07 billion"],
      ["Surface", "4 mm anti-glare glass"],
    ],
  },
  {
    title: "Touch & audio",
    rows: [
      ["Touch technology", "IR touch"],
      ["Touch points", "40 on Windows; 50 on Android"],
      ["Touch accuracy", "±2 mm on Windows"],
      ["Input", "Finger or passive stylus"],
      ["Response time", "<5 ms"],
      ["Speakers", "20W × 2"],
    ],
  },
  {
    title: "System & connection",
    rows: [
      ["Operating system", "Android 16"],
      ["Chipset", "RK 3576"],
      ["Memory", "8 GB RAM / 128 GB storage"],
      ["Wireless", "Wi-Fi 6, Bluetooth 5.4"],
      ["Ports", "HDMI, USB, USB-C, LAN and audio"],
      ["OPS", "Supported"],
      ["NFC", "Supported"],
    ],
  },
];

function SmartBoardProducts() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(products[0]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isOpen]);

  function openProduct(product: typeof products[number]) {
    setSelected(product);
    dialogRef.current?.showModal();
    setIsOpen(true);
  }

  return (
    <section id="explore-products" className="bg-[#f6f8fc] py-20">
      <div className={containerClass}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-10 bg-[#193175]" />
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#193175]">
            Explore Products
          </p>
        </div>
        <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
          Find the Right Teaching Panel
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
          Explore three screen sizes for classrooms, training spaces and meeting
          rooms.
        </p>
        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.model}
              className="flex h-100 flex-col overflow-hidden rounded-3xl border border-[#dfe6f1] bg-white shadow-sm"
            >
              <div className="relative h-64 shrink-0 overflow-hidden bg-[#eef3fb]">
                {product.model === "I8601" && (
                  <img
                    src={product.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
                  />
                )}
                <img
                  src={product.image}
                  alt={`${product.size} interactive teaching panel`}
                  loading="lazy"
                  className={`relative block h-full w-full object-center ${
                    product.model === "I8601"
                      ? "object-contain"
                      : "object-cover"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-4">
                <p className="text-sm font-semibold text-[#31569c]">
                  Model {product.model}
                </p>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold leading-tight sm:text-2xl">
                    {product.size} Teaching Panel
                  </h3>
                  <button
                    type="button"
                    onClick={() => openProduct(product)}
                    className="shrink-0 rounded-full bg-[#193175] px-4 py-2 text-sm font-semibold text-white hover:bg-[#284b9a]"
                  >
                    Explore
                  </button>
                </div>
                <p className="mt-1.5 text-sm leading-5 text-slate-600">
                  4K UHD display · Android 16 · IR touch
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-white p-0 backdrop:bg-[#091633]/75"
      >
        <div className="relative min-h-full">
          <button
            type="button"
            aria-label="Close product details"
            onClick={() => dialogRef.current?.close()}
            className="fixed right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-2xl text-[#193175] shadow-md"
          >
            ×
          </button>
          <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.3fr)_minmax(360px,0.7fr)]">
            <div className="bg-[#f6f8fc] px-5 py-8 text-[#17243b] md:px-10 lg:px-12 lg:py-10">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#31569c]">
                Model {selected.model}
              </p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
                {selected.size} Teaching Panel
              </h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-[minmax(0,500px)_minmax(0,1fr)] sm:items-start">
                <div className="flex h-75 w-full max-w-125 items-center justify-center overflow-hidden rounded-2xl bg-white">
                  <img
                    src={
                      selected.model === "I8601"
                        ? "/landing-page/SmartBoard1.webp"
                        : selected.image
                    }
                    alt={`${selected.size} interactive teaching panel`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Key Features</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6 text-slate-700 md:text-base">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="font-bold text-[#193175]"
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <h3 className="mt-9 text-2xl font-semibold">Specifications</h3>
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                {specificationGroups.map((group) => (
                  <section
                    key={group.title}
                    className="rounded-2xl border border-[#dfe6f1] bg-white p-5"
                  >
                    <h4 className="font-semibold text-[#193175]">
                      {group.title}
                    </h4>
                    <dl className="mt-3 divide-y divide-slate-200 text-sm">
                      {group.rows.map(([label, value]) => (
                        <div
                          key={label}
                          className="grid grid-cols-[38%_1fr] gap-2 py-2"
                        >
                          <dt className="text-slate-600">{label}</dt>
                          <dd className="font-medium">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
                <section className="rounded-2xl border border-[#dfe6f1] bg-white p-5">
                  <h4 className="font-semibold text-[#193175]">
                    Product Details
                  </h4>
                  <dl className="mt-3 divide-y divide-slate-200 text-sm">
                    {[
                      ["Screen size", selected.size],
                      ["Model", selected.model],
                      ["Maximum power", selected.power],
                      ["Gross weight", selected.weight],
                      ["Warranty", "3 years"],
                      ["Camera & mic", "Optional"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="grid grid-cols-[38%_1fr] gap-2 py-2"
                      >
                        <dt className="text-slate-600">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>
            </div>
            <div className="bg-white px-5 py-20 md:px-9 lg:px-7 lg:py-28">
              <div className="lg:sticky lg:top-20">
                <SmartBoardEnquiryForm
                  key={selected.model}
                  heading={`Enquire About the ${selected.size} Panel`}
                  subtext={`Model ${selected.model} selected. Tell us about your space.`}
                  buttonText="Submit Enquiry"
                  productVariant={`${selected.size} Teaching Panel (${selected.model})`}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
