"use client";

import { useEffect, useRef, useState } from "react";
import PopupForm from "@/components/PopupForm";
import IndustriesSection from "@/components/home/Industries";

export default function IndustriesEnquiry() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasOpened = useRef(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasOpened.current) return;
        hasOpened.current = true;
        setIsOpen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sectionRef}>
        <IndustriesSection />
      </div>
      <PopupForm isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
