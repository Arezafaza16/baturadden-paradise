import React from "react";
import { SERVICES, ServiceItem } from "../data";

interface ServiceBentoGridProps {
  bentoHeaderRef: React.RefObject<HTMLDivElement | null>;
  bentoGridRef: React.RefObject<HTMLDivElement | null>;
  handleServiceClick: (item: ServiceItem) => void;
  scrollToSection: (id: string) => void;
}

export function ServiceBentoGrid({
  bentoHeaderRef,
  bentoGridRef,
  handleServiceClick,
  scrollToSection
}: ServiceBentoGridProps) {
  return (
    <section id="bento-sec" className="py-24 px-4 md:px-margin-desktop max-w-max-width mx-auto">
      <div ref={bentoHeaderRef} className="text-center mb-16">
        <span className="text-river-blue font-bold tracking-[0.2em] text-xs sm:text-sm uppercase bg-river-blue/10 px-4 py-1.5 rounded-full">
          Limitless Exploration
        </span>
        <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-headline-lg text-forest-deep mt-4">Choose Your Adventure</h2>
        <p className="text-mountain-gray mt-2 text-sm sm:text-base max-w-md mx-auto">Click on any service below to view full details on inclusions and terms.</p>
      </div>

      <div ref={bentoGridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {SERVICES.map((item) => (
          <div
            key={item.id}
            onClick={() => handleServiceClick(item)}
            className=" p-6 rounded-2xl border border-outline-variant/30 text-center hover:bg-river-blue hover:text-white transition-[background-color,color] duration-300 cursor-pointer group flex flex-col justify-between h-52 outline-none select-none relative overflow-hidden"
            id={`service-card-${item.id}`}
          >
            <div className="w-16 h-16 bg-[#e1e7e7] rounded-full text-black flex items-center justify-center mx-auto mb-4 transition-[background-color] duration-300">
              <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
            </div>
            <h3 className="font-headline-md text-sm lg:text-base font-bold transition-colors ">{item.title}</h3>
            <p className="text-[11px] opacity-80 mt-1 line-clamp-1">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
