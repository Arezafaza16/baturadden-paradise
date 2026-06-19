import React, { useState } from "react";

interface TourPackage {
  id: string;
  title: string;
  category: "open-trip" | "private-trip" | "tour-banyumas";
  categoryLabel: string;
  badgeBg: string;
  duration: string;
  description: string;
  inclusions: string[];
  price: string;
  image: string;
}

const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "tirta_alam",
    title: "Tirta Alam Water Tourism",
    category: "open-trip",
    categoryLabel: "Open Trip",
    badgeBg: "bg-river-blue",
    duration: "1 Day",
    description: "Explore hidden waterfalls and quiet springs with our professional guides.",
    inclusions: [
      "Curug Bayan & Telaga Sunyi",
      "Traditional Lunch",
      "Round-trip Transportation"
    ],
    price: "Rp 250.000",
    image: "/tirta_alam.png"
  },
  {
    id: "exclusive_highland",
    title: "Exclusive Highland",
    category: "private-trip",
    categoryLabel: "Private Trip",
    badgeBg: "bg-moss-accent",
    duration: "2D 1N",
    description: "Exclusive overnight experience and private tour to the best spots on the slopes of Slamet.",
    inclusions: [
      "Glamping Luxury Experience",
      "Private Jeep Tour",
      "Full Board Meals"
    ],
    price: "Rp 1.750.000",
    image: "/exclusive_highland.png"
  },
  {
    id: "heritage_purwokerto",
    title: "Heritage Purwokerto",
    category: "tour-banyumas",
    categoryLabel: "Tour Banyumas",
    badgeBg: "bg-mountain-gray",
    duration: "1 Day",
    description: "Explore the history and authentic culinary of Purwokerto city and its surroundings.",
    inclusions: [
      "Museum Bank Rakyat Indonesia",
      "Soto Sokaraja Culinary Tour",
      "Banyumasan Batik Center"
    ],
    price: "Rp 350.000",
    image: "/heritage_purwokerto.png"
  },
  {
    id: "jeep_fun_adventure",
    title: "Jeep Fun Adventure",
    category: "open-trip",
    categoryLabel: "Open Trip",
    badgeBg: "bg-river-blue",
    duration: "4 Hours",
    description: "Adrenaline on the off-road trail of Limpakuwus pine forest with a rugged 4x4 Jeep fleet.",
    inclusions: [
      "Driver & Fuel Included",
      "Coffee Break in the Woods",
      "Drone Documentation"
    ],
    price: "Rp 450.000",
    image: "/jeep_adventure_short.png"
  },
  {
    id: "riverside_picnic",
    title: "Riverside Picnic & Relaxation",
    category: "private-trip",
    categoryLabel: "Private Trip",
    badgeBg: "bg-moss-accent",
    duration: "3 Hours",
    description: "Enjoy an exclusive picnic on the banks of the clear Baturraden river with premium local dishes.",
    inclusions: [
      "Premium Picnic Set",
      "Organic Lunch",
      "Private River Access"
    ],
    price: "Rp 350.000",
    image: "/riverside_picnic.png"
  },
  {
    id: "banyumas_heritage",
    title: "Banyumas Cultural Heritage",
    category: "tour-banyumas",
    categoryLabel: "Tour Banyumas",
    badgeBg: "bg-mountain-gray",
    duration: "5 Hours",
    description: "Trace the rich history and cultural arts of Banyumas in the local cultural center.",
    inclusions: [
      "Museum & Gallery Tickets",
      "Short Batik Workshop",
      "Cultural Guide"
    ],
    price: "Rp 275.000",
    image: "/banyumas_heritage.png"
  }
];

interface PaketTourPageProps {
  onPackageClick?: (pkg: any) => void;
}

export function PaketTourPage({ onPackageClick }: PaketTourPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const handleInquiry = (pkg: TourPackage) => {
    const phoneNumber = "6281234567890";
    const message = `Hello Baturraden Paradise, I am interested in inquiring/booking the tour package service:\n\n*Package Name:* ${pkg.title}\n*Category:* ${pkg.categoryLabel}\n*Duration:* ${pkg.duration}\n*Price:* ${pkg.price}/pax\n\nKindly provide information on schedule availability and official offers. Thank you!`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    if (activeCategory === "all") return true;
    return pkg.category === activeCategory;
  });

  return (
    <div className="w-full">
      <main className="pt-32 pb-20 px-4 md:px-margin-desktop max-w-max-width mx-auto">
        {/* Hero Section */}
        <section className="mb-16 text-left">
          <h1 className="font-display-lg text-[40px] md:text-display-lg text-forest-deep mb-4 font-bold leading-tight">
            Exploration of Natural Wonders
          </h1>
          <p className="font-body-lg text-mountain-gray max-w-2xl leading-relaxed">
            Discover professionally curated travel packages for an unforgettable experience in the heart of Baturraden and beyond.
          </p>
        </section>

        {/* Filter System */}
        <section className="mb-12 sticky top-20 z-30 py-4 bg-surface/95 backdrop-blur-sm border-b border-gray-100/30">
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-6 py-2 rounded-full font-label-md border-2 transition-[background-color,border-color,color] duration-200 cursor-pointer text-sm font-semibold ${
                activeCategory === "all"
                  ? "border-forest-deep bg-forest-deep text-mist-white"
                  : "border-outline-variant text-mountain-gray hover:border-forest-deep"
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setActiveCategory("open-trip")}
              className={`px-6 py-2 rounded-full font-label-md border-2 transition-[background-color,border-color,color] duration-200 cursor-pointer text-sm font-semibold ${
                activeCategory === "open-trip"
                  ? "border-forest-deep bg-forest-deep text-mist-white"
                  : "border-outline-variant text-mountain-gray hover:border-forest-deep"
              }`}
            >
              Open Trip
            </button>
            <button
              onClick={() => setActiveCategory("private-trip")}
              className={`px-6 py-2 rounded-full font-label-md border-2 transition-[background-color,border-color,color] duration-200 cursor-pointer text-sm font-semibold ${
                activeCategory === "private-trip"
                  ? "border-forest-deep bg-forest-deep text-mist-white"
                  : "border-outline-variant text-mountain-gray hover:border-forest-deep"
              }`}
            >
              Private Trip
            </button>
            <button
              onClick={() => setActiveCategory("tour-banyumas")}
              className={`px-6 py-2 rounded-full font-label-md border-2 transition-[background-color,border-color,color] duration-200 cursor-pointer text-sm font-semibold ${
                activeCategory === "tour-banyumas"
                  ? "border-forest-deep bg-forest-deep text-mist-white"
                  : "border-outline-variant text-mountain-gray hover:border-forest-deep"
              }`}
            >
              Tour Banyumas
            </button>
          </div>
        </section>

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter" id="package-grid">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => onPackageClick && onPackageClick(pkg)}
              className="package-card group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-[box-shadow,transform] duration-300 border border-outline-variant/10 text-left flex flex-col justify-between cursor-pointer"
              style={{ transform: "translateY(0px)" }}
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={pkg.image}
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`${pkg.badgeBg} text-mist-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}>
                      {pkg.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-headline-md text-forest-deep text-lg font-bold my-0 leading-tight">
                      {pkg.title}
                    </h3>
                    <span className="flex items-center text-mountain-gray text-xs font-semibold whitespace-nowrap shrink-0 mt-0.5">
                      <span className="material-symbols-outlined text-sm mr-1">schedule</span> {pkg.duration}
                    </span>
                  </div>

                  <p className="text-mountain-gray text-sm mb-4 line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {pkg.inclusions.map((inclusion, idx) => (
                      <div key={idx} className="flex items-center text-xs text-mountain-gray font-medium">
                        <span className="material-symbols-outlined text-[16px] mr-2 text-moss-accent">check_circle</span>
                        {inclusion}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex flex-wrap items-center justify-between pt-4 border-t border-outline-variant/10 gap-2">
                  <div className="text-left">
                    <span className="text-[10px] text-mountain-gray block uppercase font-bold tracking-wider">Starting from</span>
                    <span className="font-bold text-river-blue text-sm sm:text-base">{pkg.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {onPackageClick && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onPackageClick(pkg);
                        }}
                        className="border border-river-blue/20 text-river-blue hover:bg-river-blue hover:text-white px-3.5 py-2 rounded-lg text-xs font-bold transition-[background-color,color,border-color] duration-200 cursor-pointer inline-flex items-center gap-1 focus:outline-none"
                      >
                        View Details
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInquiry(pkg);
                      }}
                      className="bg-forest-deep text-mist-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-moss-accent transition-colors cursor-pointer"
                    >
                      Inquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
