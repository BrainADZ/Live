"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ImageIcon, Minus, Plus } from "lucide-react";
import DemoForm from "@/components/DemoForm";
import PlatformImageSlot from "@/components/PlatformImageSlot";

type SoftwarePageContent = {
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  heroImage?: string;
  overviewImage?: string;
  demoUrl?: string;
  overview: string;
  stats: { label: string; value?: string }[];
  features: { title: string; text: string }[];
  modules: { title: string; text: string }[];
  workflow: { title: string; text: string }[];
  people: { title: string; text: string }[];
  whyChoose: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  note?: string;
};

// Add product images to /public, then set heroImage and overviewImage below.
// The figures below describe the bundled demo, not visitor usage.

const wayfinding: SoftwarePageContent = {
  name: "Wayfinding Software",
  eyebrow: "Wayezy Visitor Navigation",
  headline: "Help Visitors Discover and Navigate Your Venue",
  summary:
    "Help visitors find stores, explore three floors and follow directions from a kiosk or their own phone.",
  heroImage: "",
  overviewImage: "", // Add this product screenshot path when available.
  demoUrl: "", // Add the Wayfinding Software demo link here when ready.
  overview:
    "Wayezy brings a searchable mall directory, interactive floor maps and route guidance together across kiosk and mobile views. Visitors can start at a kiosk, scan a QR code and continue on their phone. The bundled demo also includes an admin hub, member experience and sample venue content.",
  stats: [
    { label: "Floors in the demo map", value: "3" },
    { label: "Visitor languages", value: "2" },
    { label: "Sample kiosk locations", value: "4" },
  ],
  features: [
    {
      title: "Find places",
      text: "Search stores, dining, services and other destinations in the venue directory.",
    },
    {
      title: "Explore floors",
      text: "Use the interactive 3D map or 2D fallback and switch between floors.",
    },
    {
      title: "Follow a route",
      text: "Get floor-aware directions, choose a step-free route and continue from a kiosk to a phone with a QR code.",
    },
  ],
  modules: [
    {
      title: "Store and Service Search",
      text: "Find shops, restaurants, home decor, amenities and services from the kiosk or phone interface.",
    },
    {
      title: "Multi-Floor Map",
      text: "Inspect floor layouts, tap locations and switch floors in the interactive venue map.",
    },
    {
      title: "Route Guidance",
      text: "Follow a route across floors with distance, time estimates and turn-by-turn steps. Choose a step-free route when needed.",
    },
    {
      title: "Kiosk-to-Phone QR",
      text: "Scan a kiosk QR code to continue the selected route or open the map on a phone.",
    },
    {
      title: "Language and Mobile App",
      text: "Switch the visitor interface between English and Hindi. Install the mobile web app on supported browsers and reopen cached pages offline.",
    },
    {
      title: "Admin Hub",
      text: "Manage stores, offers, events, kiosk ads and restaurant wait times. Shared updates and server-enforced admin access require a connected deployment.",
    },
  ],
  workflow: [
    {
      title: "Discover a destination",
      text: "A visitor searches or browses stores, dining and venue services.",
    },
    {
      title: "Inspect the venue",
      text: "They open a destination and locate it on the relevant floor map.",
    },
    {
      title: "Start directions",
      text: "The map shows a floor-aware route from the selected start point, with step-free and spoken guidance options.",
    },
    {
      title: "Continue on a phone",
      text: "A kiosk can generate a QR code so visitors carry the map or route with them.",
    },
  ],
  people: [
    {
      title: "Visitors",
      text: "Find destinations, switch between English and Hindi, and follow map or spoken directions at a kiosk or on a phone.",
    },
    {
      title: "Stores and Restaurants",
      text: "Present store details, offers and, where applicable, restaurant wait times.",
    },
    {
      title: "Venue Team",
      text: "Manage listings and visitor content through role-based admin controls in the connected deployment.",
    },
  ],
  whyChoose: [
    {
      title: "Faster Discovery",
      text: "Visitors can search destinations, browse categories and check useful venue details in one place.",
    },
    {
      title: "Map-Based Directions",
      text: "Floor maps and route views help visitors move from their starting point to a selected destination.",
    },
    {
      title: "Kiosk to Phone",
      text: "A QR handoff lets visitors continue a selected map or route on their own device.",
    },
    {
      title: "Accessible Guidance",
      text: "Step-free routing and optional spoken directions give visitors more ways to follow a route.",
    },
    {
      title: "Venue Content Controls",
      text: "The connected admin workflow supports updates to stores, offers, events and restaurant wait times.",
    },
  ],
  faqs: [
    {
      q: "Can visitors find stores and services by search?",
      a: "Yes. The visitor interface supports search and category browsing for destinations and venue services.",
    },
    {
      q: "Can directions continue from a kiosk to a phone?",
      a: "Yes. The kiosk can generate a QR code for opening the selected map or route on a visitor's phone.",
    },
    {
      q: "Can venue teams update listings and offers?",
      a: "A connected server-backed deployment provides admin workflows for permitted users. The linked static repository uses browser-local demo data.",
    },
    {
      q: "Does it work on mobile devices?",
      a: "Yes. The interface is designed for phones, can be installed as a web app on supported browsers and can reopen cached pages offline after an initial visit.",
    },
    {
      q: "Does it show a visitor's live location?",
      a: "The app supports beacon-based positioning and rerouting when used with a compatible native beacon setup. The static web demo includes a location simulator; a browser alone does not provide that live beacon feed.",
    },
    {
      q: "Are membership and one-time codes live in the demo?",
      a: "The static build demonstrates member cards, favourites, points, offers and parking with browser-local data. Real one-time-code delivery and shared member accounts need a connected backend.",
    },
  ],
  note: "These numbers and examples describe the bundled demo, not live visitor activity. The linked repository is a static hosting build: demo data and membership stay in each browser. Shared updates, real one-time codes and server-enforced admin access require a connected backend; live beacon positioning also needs a compatible native integration.",
};

export default function Page() {
  const detail = wayfinding;
  const [demoOpen, setDemoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openDemo = () => {
    if (detail.demoUrl) {
      window.open(detail.demoUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setDemoOpen(true);
  };

  return (
    <main className="bg-white text-[#161616] [--section-space:1.25rem] md:[--section-space:1.75rem] lg:[--section-space:2rem]">
      <section className="relative min-h-105 overflow-hidden bg-[#07132e] text-white md:min-h-120 lg:min-h-135">
        {detail.heroImage ? (
          <Image
            src={detail.heroImage}
            alt={`${detail.name} banner`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-end bg-[linear-gradient(110deg,#07132e,#193175)] pr-[8%]">
            <div className="hidden flex-col items-center gap-3 rounded-[20px] border border-white/25 bg-white/10 px-12 py-10 text-white/70 lg:flex">
              <ImageIcon size={52} strokeWidth={1} />
              <span className="text-[14px]">
                {detail.name} hero banner placeholder
              </span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.68)_38%,rgba(0,0,0,0.05)_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-135 max-w-450 flex-col px-5 py-10 md:min-h-150 md:px-4 lg:min-h-135 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 text-[16px] font-light"
          >
            <Link href="/" className="text-[#9cbdff] hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/software-platforms"
              className="text-[#9cbdff] hover:underline"
            >
              Software Platforms
            </Link>
            <span>/</span>
            <span>{detail.name}</span>
          </nav>
          <div className="mt-12 max-w-205 md:mt-14">
            <p className="mb-4 text-[13px] uppercase tracking-[2.5px] text-[#b9ceff]">
              {detail.eyebrow}
            </p>
            <h1 className="text-[38px] font-semibold leading-[1.15] tracking-[-1.2px] md:text-[48px] lg:text-[56px]">
              {detail.headline}
            </h1>
          </div>
          <div className="mt-auto pb-8 md:pb-9 lg:pb-10">
            <p className="max-w-195 text-[15px] font-light leading-[1.5] text-white/90 md:text-[17px]">
              {detail.summary}
            </p>
            <button
              type="button"
              onClick={openDemo}
              disabled={!detail.demoUrl}
              aria-disabled={!detail.demoUrl}
              title={!detail.demoUrl ? "Demo coming soon" : undefined}
                className="mt-8 inline-flex h-14.5 min-w-56.25 items-center justify-center gap-4 rounded-full bg-[#193175] px-4 text-[13px] font-bold text-white shadow-[0_14px_45px_rgba(60,91,155,0.35)] transition duration-300 hover:bg-[#2f4a82] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#193175]"
            >
              View Demo <ArrowRight size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>


      <section className="section-spacing bg-white px-5 md:px-4 lg:px-12">
        <div className="mx-auto grid max-w-450 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#193175]">
              Software Overview
            </p>
            <h2 className="text-[34px] font-normal leading-[1.15] md:text-[46px]">
              {detail.name} at a Glance
            </h2>
            <p className="mt-6 text-[16px] font-light leading-[1.75] text-black/70">
              {detail.overview}
            </p>
            <ul className="mt-7 space-y-3">
              {detail.features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3 text-[15px] text-[#253858]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#193175]" aria-hidden="true" />
                  <span>{feature.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <PlatformImageSlot src={detail.overviewImage} alt="Wayfinding Software screenshot" label="Wayfinding Software screenshot" />
        </div>
      </section>


      <section className="section-spacing bg-white px-5 md:px-4 lg:px-12">
        <div className="mx-auto max-w-450">
          <p className="text-[13px] uppercase tracking-[2.5px] text-[#193175]">
            Platform modules
          </p>
          <h2 className="mt-4 text-[34px] font-normal leading-[1.15] md:text-[46px]">
            Explore the Functions in {detail.name}
          </h2>
          <div className="mt-9 grid gap-x-12 md:grid-cols-2">
            {detail.modules.map((module, index) => (
              <div key={module.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[#dfe6f1] py-6">
                <span className="pt-1 text-[13px] font-medium text-[#193175]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[20px] font-medium">{module.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-[1.7] text-[#616161]">
                    {module.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {detail.note && (
            <p className="mt-8 rounded-[12px] border border-[#dfe6f1] bg-[#f6f8fc] p-5 text-[15px] leading-[1.65] text-[#525252]">
              {detail.note}
            </p>
          )}
        </div>
      </section>

      <section className="section-spacing bg-[#f6f8fc] px-5 md:px-4 lg:px-12">
        <div className="mx-auto grid max-w-450 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-[13px] uppercase tracking-[2.5px] text-[#193175]">People &amp; use cases</p>
            <h2 className="mt-4 text-[34px] font-normal leading-[1.15] md:text-[46px]">
              Built for the People Using It
            </h2>
            <p className="mt-5 max-w-130 text-[16px] font-light leading-[1.75] text-black/65">
              Each role gets a clear view of the work and information relevant to them.
            </p>
          </div>
          <ul className="border-t border-[#cbd5e6]">
            {detail.people.map((person) => (
              <li key={person.title} className="grid gap-3 border-b border-[#cbd5e6] py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <h3 className="text-[20px] font-medium text-[#193175]">{person.title}</h3>
                <p className="text-[15px] font-light leading-[1.7] text-[#525d70]">{person.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-spacing px-5 md:px-4 lg:px-12">
        <div className="mx-auto max-w-450">
          <p className="text-[13px] uppercase tracking-[2.5px] text-[#193175]">Product workflow</p>
          <h2 className="mt-4 text-[34px] font-normal leading-[1.15] md:text-[46px]">
            How {detail.name} Works
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {detail.workflow.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-[#193175] pt-5">
                <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#193175]">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[21px] font-medium">{step.title}</h3>
                <p className="mt-2 max-w-105 text-[15px] font-light leading-[1.7] text-[#616161]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>


      <section className="section-spacing bg-white px-5 md:px-4 lg:px-12">
        <div className="mx-auto max-w-450">
          <div className="mb-8 text-center">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#193175]">
              FAQ
            </p>
            <h2 className="text-[34px] font-normal leading-[1.15] tracking-[-1px] md:text-[46px]">
              Common Questions about {detail.name}
            </h2>
          </div>
          <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
            {detail.faqs.map((faq, index) => (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-[26px] border bg-white transition ${
                  openFaq === index
                    ? "border-[#193175]/35 shadow-[0_22px_70px_rgba(60,91,155,0.12)]"
                    : "border-black/10"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-6"
                >
                  <span className="text-[16px] font-light leading-[1.45] text-black md:text-[17px]">
                    {faq.q}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6f8fc] text-[#193175]">
                    {openFaq === index ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="mx-5 border-t border-[#193175]/15 pb-6 pt-4 md:mx-6">
                    <p className="text-[15px] font-light leading-[1.75] text-black/65">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="mx-auto w-full max-w-450 px-4 lg:px-10">
          <div className="flex min-h-65 overflow-hidden bg-[#193175] md:min-h-75">
            <div className="relative hidden w-[32%] shrink-0 md:block">
              <Image
                src="/CTA/cta.webp"
                alt="BrainADZ Live digital solutions"
                fill
                sizes="(max-width: 768px) 0px, 32vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-8 px-7 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-14">
              <div className="max-w-145">
                <h2 className="text-[20px] font-semibold leading-tight text-white md:text-[26px] lg:text-[30px]">
                  Ready to Explore {detail.name}?
                </h2>
                <p className="mt-4 text-[16px] font-light leading-[1.55] text-white">
                  See the platform workflows and discuss how they fit your team.
                </p>
              </div>
              <button
                type="button"
                onClick={openDemo}
                className="group inline-flex h-13 w-fit min-w-52.5 items-center justify-between rounded-sm border border-white px-6 text-[15px] font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#193175] md:min-w-57.5"
              >
                <span>Request a Demo</span>
                <ArrowRight
                  size={26}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </section>
      <DemoForm isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </main>
  );
}
