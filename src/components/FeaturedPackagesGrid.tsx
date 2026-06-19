import React from "react";
import { PACKAGES, PackageItem } from "../data";

interface FeaturedPackagesGridProps {
  featuredHeaderRef: React.RefObject<HTMLDivElement | null>;
  featuredGridRef: React.RefObject<HTMLDivElement | null>;
  handlePackageClick: (item: PackageItem) => void;
  scrollToSection: (id: string) => void;
}

export function FeaturedPackagesGrid({
  featuredHeaderRef,
  featuredGridRef,
  handlePackageClick,
  scrollToSection
}: FeaturedPackagesGridProps) {
  return (
    <section id="featured-sec" className="bg-surface-container-low py-24 border-y border-outline-variant/10">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">

        <div ref={featuredHeaderRef} className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-moss-accent font-bold tracking-[0.15em] text-xs uppercase bg-moss-accent/10 px-3 py-1 rounded-md">
              Exclusive Offers
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-headline-lg text-forest-deep mt-3">Selected Experiences</h2>
            <p className="text-mountain-gray mt-2 text-sm sm:text-base">A curated collection of adventures to provide unforgettable moments in the heart of Baturraden.</p>
          </div>
          <button
            onClick={() => scrollToSection("lead-sec")}
            className="text-river-blue hover:text-forest-deep font-bold flex items-center justify-center gap-2 group transition-colors text-sm sm:text-base bg-white px-5 py-2.5 rounded-full shadow-sm border border-outline-variant/10 cursor-pointer focus:outline-none"
          >
            View All / Custom Tours
            <span className="material-symbols-outlined group-hover:translate-x-1.5 transition-transform text-[18px]">arrow_forward</span>
          </button>
        </div>

        <div ref={featuredGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => handlePackageClick(pkg)}
              className="relative group overflow-hidden rounded-3xl h-[500px] shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300"
              id={`package-card-${pkg.id}`}
            >
              <img
                alt={pkg.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                src={pkg.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

              <div className="absolute bottom-0 left-0 w-full p-6 transition-transform duration-300">
                <div className="glass-card p-6 rounded-2xl text-forest-deep shadow-2xl relative">
                  <div className="flex justify-between items-start mb-2.5 gap-2 text-left">
                    <h3 className="font-headline-md text-base sm:text-lg text-forest-deep font-bold line-clamp-1">{pkg.title}</h3>
                    <span className={`${pkg.badgeColor} text-mist-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider block whitespace-nowrap`}>
                      {pkg.category}
                    </span>
                  </div>
                  <p className="text-mountain-gray text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed text-left">{pkg.description}</p>
                  <div className="flex justify-between items-center border-t border-mountain-gray/10 pt-3.5">
                    <span className="font-bold text-river-blue text-sm sm:text-base">
                      {pkg.price}
                      {pkg.priceUnit && <small className="text-mountain-gray font-normal text-xs">{pkg.priceUnit}</small>}
                    </span>
                    <div className="flex items-center gap-1.5 text-forest-deep font-bold text-xs">
                      <span className="group-hover:translate-x-0.5 transition-transform">Learn More</span>
                      <span className="material-symbols-outlined text-sm font-semibold">arrow_outward</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
