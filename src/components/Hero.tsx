import React from "react";

interface HeroProps {
  heroTitleRef: React.RefObject<HTMLHeadingElement | null>;
  heroSubRef: React.RefObject<HTMLParagraphElement | null>;
  heroBtnsRef: React.RefObject<HTMLDivElement | null>;
  heroArrowRef: React.RefObject<HTMLDivElement | null>;
  scrollToSection: (id: string) => void;
  onVideoTimeUpdate?: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
}

export function Hero({
  heroTitleRef,
  heroSubRef,
  heroBtnsRef,
  heroArrowRef,
  scrollToSection,
  onVideoTimeUpdate
}: HeroProps) {
  return (
    <header id="hero-sec" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          playsInline
          onTimeUpdate={onVideoTimeUpdate}
          className="w-full h-full object-cover filter brightness-95"
        >
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mt-12">
        <h1 ref={heroTitleRef} className="font-display-lg text-4xl sm:text-5xl md:text-display-lg text-white text-shadow-sm mb-6 leading-tight">
          Discover the Best of Baturraden
        </h1>
        <p ref={heroSubRef} className="font-headline-md text-sm sm:text-base md:text-headline-md text-mist-white/90 mb-10 tracking-widest uppercase font-semibold">
          Tour • Adventure • Gathering • Documentation
        </p>
        <div className="overflow-hidden py-2 px-4 -mx-4">
          <div ref={heroBtnsRef} className="flex flex-col sm:flex-row gap-4 justify-center will-change-transform">
            <button
              onClick={() => scrollToSection("bento-sec")}
              className="bg-white/20 backdrop-blur-md border border-white/40 text-mist-white px-10 py-4 rounded-full font-headline-md hover:bg-white/30 transition-[background-color] duration-300 cursor-pointer will-change-transform"
            >
              Explore Packages
            </button>
          </div>
        </div>
      </div>

      <div ref={heroArrowRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer transition-opacity hover:opacity-80">
        <button onClick={() => scrollToSection("bento-sec")} aria-label="Scroll Down" className="animate-bounce focus:outline-none">
          <span className="material-symbols-outlined text-white text-4xl">keyboard_double_arrow_down</span>
        </button>
      </div>
    </header>
  );
}
