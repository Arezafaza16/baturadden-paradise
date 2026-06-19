import React from "react";

interface InstagramGridProps {
  instaHeaderRef: React.RefObject<HTMLDivElement | null>;
  instaGridRef: React.RefObject<HTMLDivElement | null>;
}

export function InstagramGrid({ instaHeaderRef, instaGridRef }: InstagramGridProps) {
  return (
    <section className="py-24 px-4 md:px-margin-desktop max-w-max-width mx-auto border-b border-outline-variant/10">
      <div ref={instaHeaderRef} className="text-center mb-16">
        <span className="text-river-blue font-bold tracking-[0.2em] text-xs uppercase bg-river-blue/10 px-3.5 py-1.5 rounded-full">
          Social Media @baturraden
        </span>
        <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-headline-lg text-forest-deep mt-4">Connect with Us</h2>
        <p className="text-mountain-gray mt-2 text-sm sm:text-base">Get the latest info and peek at our fun adventures on Instagram</p>
      </div>

      <div ref={instaGridRef} className="flex flex-wrap justify-center gap-8 md:gap-16 items-center">
        
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center group cursor-pointer"
          id="insta-link-infobaturraden"
        >
          <div className="w-24 h-24 rounded-full p-1 border-2 border-river-blue/30 group-hover:border-river-blue group-hover:scale-105 transition-[border-color,transform] duration-300 mb-4 overflow-hidden relative shadow-lg">
            <img
              alt="IG Profile @infobaturraden"
              className="w-full h-full object-cover rounded-full"
              src="/ig_infobaturraden.png"
            />
          </div>
          <span className="font-bold text-sm text-forest-deep group-hover:text-river-blue transition-colors">@infobaturraden</span>
          <span className="text-[11px] text-mountain-gray/80 mt-0.5">Tourism Information Media</span>
        </a>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center group cursor-pointer"
          id="insta-link-jeepbaturraden"
        >
          <div className="w-24 h-24 rounded-full p-1 border-2 border-river-blue/30 group-hover:border-river-blue group-hover:scale-105 transition-[border-color,transform] duration-300 mb-4 overflow-hidden relative shadow-lg">
            <img
              alt="IG Profile @jeepbaturraden"
              className="w-full h-full object-cover rounded-full"
              src="/ig_jeepbaturraden.png"
            />
          </div>
          <span className="font-bold text-sm text-forest-deep group-hover:text-river-blue transition-colors">@jeepbaturraden</span>
          <span className="text-[11px] text-mountain-gray/80 mt-0.5">Official Jeep Adventure</span>
        </a>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center group cursor-pointer"
          id="insta-link-baturradenparadise"
        >
          <div className="w-24 h-24 rounded-full p-1 border-2 border-river-blue/30 group-hover:border-river-blue group-hover:scale-105 transition-[border-color,transform] duration-300 mb-4 overflow-hidden relative shadow-lg">
            <img
              alt="IG Profile @baturradenparadise"
              className="w-full h-full object-cover rounded-full"
              src="/ig_baturradenparadise.png"
            />
          </div>
          <span className="font-bold text-sm text-forest-deep group-hover:text-river-blue transition-colors">@baturradenparadise</span>
          <span className="text-[11px] text-mountain-gray/80 mt-0.5">Premium Organizers</span>
        </a>

      </div>
    </section>
  );
}
