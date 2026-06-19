import React, { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ServiceItem, PackageItem } from "../data";
import { Hero } from "../components/Hero";
import { ServiceBentoGrid } from "../components/ServiceBentoGrid";
import { FeaturedPackagesGrid } from "../components/FeaturedPackagesGrid";
import { InstagramGrid } from "../components/InstagramGrid";
import { ContactLeadForm } from "../components/ContactLeadForm";

interface HomeProps {
  handleServiceClick: (item: ServiceItem) => void;
  handlePackageClick: (item: PackageItem) => void;
  scrollToSection: (id: string) => void;
  contactRef: React.RefObject<HTMLElement | null>;
  showUI: boolean;
  setShowUI: (show: boolean) => void;
}

export function Home({
  handleServiceClick,
  handlePackageClick,
  scrollToSection,
  contactRef,
  showUI,
  setShowUI
}: HomeProps) {
  // Hero and interactive reveal references
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroBtnsRef = useRef<HTMLDivElement>(null);
  const heroArrowRef = useRef<HTMLDivElement>(null);

  const bentoHeaderRef = useRef<HTMLDivElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);
  const featuredHeaderRef = useRef<HTMLDivElement>(null);
  const featuredGridRef = useRef<HTMLDivElement>(null);
  const instaHeaderRef = useRef<HTMLDivElement>(null);
  const instaGridRef = useRef<HTMLDivElement>(null);

  // Safety fallback: auto-reveal UI after 8 seconds
  useEffect(() => {
    if (showUI) return;
    const timer = setTimeout(() => {
      setShowUI(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, [showUI, setShowUI]);

  // Video timeupdate handler to trigger UI 1 second before video ends
  const handleVideoTimeUpdate = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (showUI) return;
    const video = e.currentTarget;
    if (video.duration && video.duration - video.currentTime <= 1.0) {
      setShowUI(true);
    }
  }, [showUI, setShowUI]);

  // 1. Hero entry timeline triggered when showUI becomes true (with Context reversion)
  useEffect(() => {
    if (!showUI) {
      gsap.set([heroTitleRef.current, heroSubRef.current, heroBtnsRef.current, heroArrowRef.current], { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        heroTitleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" },
        0.1
      );
      tl.fromTo(
        heroSubRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 0.9, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );
      tl.fromTo(
        heroBtnsRef.current,
        { y: 80 },
        { y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );
      tl.set(heroBtnsRef.current, { opacity: 1 }, "<");
      tl.fromTo(
        heroArrowRef.current,
        { y: -15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );
    });

    return () => ctx.revert();
  }, [showUI]);

  // 2. Scroll Reveal Utility with IntersectionObserver (with Context reversion)
  useEffect(() => {
    let b1: IntersectionObserver | undefined;
    let b2: IntersectionObserver | undefined;
    let f1: IntersectionObserver | undefined;
    let f2: IntersectionObserver | undefined;
    let i1: IntersectionObserver | undefined;
    let i2: IntersectionObserver | undefined;

    const ctx = gsap.context(() => {
      const revealOnScroll = (element: HTMLElement | null, animation: () => void) => {
        if (!element) return;
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animation();
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 }
        );
        observer.observe(element);
        return observer;
      };

      // Bento grids
      b1 = revealOnScroll(bentoHeaderRef.current, () => {
        gsap.fromTo(
          bentoHeaderRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        );
      });

      b2 = revealOnScroll(bentoGridRef.current, () => {
        if (!bentoGridRef.current) return;
        const items = bentoGridRef.current.children;
        gsap.fromTo(
          items,
          { y: 50, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.08,
            duration: 0.8,
            ease: "power2.out"
          }
        );
      });

      // Featured tour packages
      f1 = revealOnScroll(featuredHeaderRef.current, () => {
        gsap.fromTo(
          featuredHeaderRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        );
      });

      f2 = revealOnScroll(featuredGridRef.current, () => {
        if (!featuredGridRef.current) return;
        const cards = featuredGridRef.current.children;
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0, rotateX: -5 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out"
          }
        );
      });

      // Instagram links grid
      i1 = revealOnScroll(instaHeaderRef.current, () => {
        gsap.fromTo(
          instaHeaderRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }
        );
      });

      i2 = revealOnScroll(instaGridRef.current, () => {
        if (!instaGridRef.current) return;
        const avatars = instaGridRef.current.children;
        gsap.fromTo(
          avatars,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: "back.out(1.5)"
          }
        );
      });
    });

    return () => {
      ctx.revert();
      if (b1) b1.disconnect();
      if (b2) b2.disconnect();
      if (f1) f1.disconnect();
      if (f2) f2.disconnect();
      if (i1) i1.disconnect();
      if (i2) i2.disconnect();
    };
  }, []);

  return (
    <>
      <Hero
        heroArrowRef={heroArrowRef}
        heroBtnsRef={heroBtnsRef}
        heroSubRef={heroSubRef}
        heroTitleRef={heroTitleRef}
        scrollToSection={scrollToSection}
        onVideoTimeUpdate={handleVideoTimeUpdate}
      />
      
      <ServiceBentoGrid
        bentoGridRef={bentoGridRef}
        bentoHeaderRef={bentoHeaderRef}
        handleServiceClick={handleServiceClick}
        scrollToSection={scrollToSection}
      />

      <FeaturedPackagesGrid
        featuredGridRef={featuredGridRef}
        featuredHeaderRef={featuredHeaderRef}
        handlePackageClick={handlePackageClick}
        scrollToSection={scrollToSection}
      />

      <InstagramGrid
        instaGridRef={instaGridRef}
        instaHeaderRef={instaHeaderRef}
      />

      <ContactLeadForm contactRef={contactRef} />
    </>
  );
}
