import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ServiceItem, PackageItem } from "./data";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { PaketTourPage } from "./pages/PaketTourPage";
import { ServicePage } from "./pages/ServicePage";
import { PackagePage } from "./pages/PackagePage";
import { BlogPage } from "./pages/BlogPage";

export default function App() {
  // Navigation Routing States
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [activeLink, setActiveLink] = useState<string>("Destinations");
  const [showUI, setShowUI] = useState<boolean>(false);

  // Modal target references
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  // GSAP animation refs for global sidebar entry
  const sidebarRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Entry Transition and Scroll listener
  useEffect(() => {
    // Toggle styling on header scroll (transparent vs opaque)
    const handleScroll = () => {
      const nav = document.querySelector("nav");
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add("shadow-md");
          nav.classList.replace("bg-white/70", "bg-white/95");
        } else {
          nav.classList.remove("shadow-md");
          nav.classList.replace("bg-white/95", "bg-white/70");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ScrollSpy to update active link on scroll (Home Page sections)
  useEffect(() => {
    if (currentPage !== "home") return;

    const sections = [
      { id: "hero-sec", link: "Destinations" },
      { id: "bento-sec", link: "Destinations" },
      { id: "featured-sec", link: "Recommendation" },
      { id: "lead-sec", link: "About Us" }
    ];

    const observers = sections.map((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(sec.link);
            }
          });
        },
        {
          rootMargin: "-40% 0px -40% 0px"
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [currentPage]);

  // Smooth Scrolling Helper
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServiceClick = (item: ServiceItem) => {
    if (item.id === "paket_tour") {
      setCurrentPage("paket_tour");
      setActiveLink("Recommendation");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setSelectedService(item);
      setCurrentPage("service_page");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePackageClick = (item: any) => {
    // Dynamically normalize package schemas to a unified PackageItem configuration
    const normalized: PackageItem = {
      id: item.id || "custom_pkg",
      title: item.title || "Tour Package",
      category: item.category === "open-trip" || item.category === "Recommended" ? "Recommended" : item.category === "private-trip" || item.category === "Adventure" ? "Adventure" : "Business",
      description: item.description || "",
      longDescription: item.longDescription || `${item.description || "Special adventure around Mount Slamet foothills."} At Baturraden Paradise, we are ready to realize your dream holiday with complete, safe, and comfortable facilities, accompanied by local tour guides officially licensed by Baturraden tourism. Suitable for all age groups.`,
      price: item.price || "Contact Us",
      priceRaw: item.priceRaw || (item.price ? String(item.price).replace(/[^0-9]/g, "") : "Custom"),
      priceUnit: item.priceUnit || "/pax",
      image: item.image || "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      badgeColor: item.badgeColor || item.badgeBg || "bg-river-blue",
      features: item.features || item.inclusions || ["Professional Service", "Main Entry Ticket", "Delicious Lunch"],
      includes: item.includes || item.inclusions || ["Main Destination Access", "Licensed Guide", "Premium Mineral Water"],
      itinerary: item.itinerary || [
        "08:00 - Meeting point at Purwokerto / Baturraden pickup point",
        "09:00 - Leisurely trip and safety briefing by the guide",
        "10:00 - Entering main tourist area, exploration & photography session",
        "11:30 - Fun group activity based on selected package",
        "12:30 - Rest & Lunch with traditional local dishes",
        "14:00 - Relaxing session, shopping for typical Banyumasan souvenirs",
        "16:00 - Journey back to main meeting point & Tour finished"
      ]
    };
    setSelectedPackage(normalized);
    setCurrentPage("package_page");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      id="app-root"
      className="bg-surface text-on-surface font-body-md overflow-x-hidden min-h-screen selection:bg-river-blue selection:text-white"
    >
      {/* Global Navbar Component */}
      <Navbar
        activeLink={activeLink}
        currentPage={currentPage}
        onPackageClick={handlePackageClick}
        scrollToSection={scrollToSection}
        setActiveLink={setActiveLink}
        setCurrentPage={setCurrentPage}
        showUI={showUI}
      />

      {/* Global Quick Action Floating Nav Links */}
      <Sidebar sidebarRef={sidebarRef} scrollToSection={scrollToSection} showUI={showUI} currentPage={currentPage} />

      {/* Page Content Router */}
      <main className="w-full">
        {currentPage === "home" && (
          <Home
            contactRef={contactRef}
            handlePackageClick={handlePackageClick}
            handleServiceClick={handleServiceClick}
            scrollToSection={scrollToSection}
            showUI={showUI}
            setShowUI={setShowUI}
          />
        )}
        
        {/* Placeholder for Next Pages / Subpages */}
        {currentPage === "paket_tour" && (
          <PaketTourPage onPackageClick={handlePackageClick} />
        )}

        {currentPage === "service_page" && selectedService && (
          <ServicePage
            service={selectedService}
            onBack={() => {
              setCurrentPage("home");
              setSelectedService(null);
              setActiveLink("Destinations");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onPackageClick={handlePackageClick}
          />
        )}

        {currentPage === "package_page" && selectedPackage && (
          <PackagePage
            pkg={selectedPackage}
            onBack={() => {
              setCurrentPage("home");
              setSelectedPackage(null);
              setActiveLink("Destinations");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {currentPage === "blog" && (
          <BlogPage />
        )}

        {currentPage === "gallery" && (
          <div className="pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center px-4">
            <h1 className="font-display-lg text-4xl text-forest-deep mb-4 font-bold">Paradise Gallery</h1>
            <p className="text-mountain-gray max-w-md">Cinematic visual exploration of the beauty of Curug, Forest, and Baturraden adventures.</p>
            <button
              onClick={() => setCurrentPage("home")}
              className="mt-8 bg-river-blue text-white font-bold py-3 px-8 rounded-full shadow hover:bg-forest-deep transition-[background-color,box-shadow] duration-200 cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        )}
      </main>

      {/* Global Footer Component */}
      <Footer
        onPackageClick={handlePackageClick}
        scrollToSection={scrollToSection}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
