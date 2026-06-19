import React from "react";

interface SidebarProps {
  sidebarRef: React.RefObject<HTMLDivElement | null>;
  scrollToSection: (id: string) => void;
  showUI: boolean;
  currentPage: string;
}

export function Sidebar({ sidebarRef, scrollToSection, showUI, currentPage }: SidebarProps) {
  const getWhatsAppURL = () => {
    const phone = "+6281234567890";
    const text = "Hello Baturraden Paradise, I would like to inquire about custom tour package services to Baturraden.";
    return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      ref={sidebarRef}
      className={`fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-40 bg-mist-white/80 backdrop-blur-xl border border-outline-variant/20 rounded-xl p-2.5 shadow-xl shadow-river-blue/10 transition-[transform,opacity] duration-1000 ease-out ${
        (!showUI && currentPage === "home") ? "translate-x-20 opacity-0 pointer-events-none" : "translate-x-0 opacity-100"
      }`}
    >
      <div className="hidden lg:block px-2 py-1 mb-2">
        <p className="text-[10px] uppercase tracking-widest text-mountain-gray font-bold">Quick Action</p>
      </div>

      <a
        href={getWhatsAppURL()}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-moss-accent text-mist-white rounded-lg p-3 hover:scale-115 hover:-translate-y-0.5 transition-[transform,background-color] duration-300 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-moss-accent/20 cursor-pointer"
        title="WhatsApp Inquiry"
      >
        <span className="material-symbols-outlined text-[20px]">chat</span>
        <span className="hidden lg:inline font-label-md">WhatsApp Inquiry</span>
      </a>

      <button
        onClick={() => scrollToSection("lead-sec")}
        className="text-mountain-gray hover:text-river-blue bg-white hover:bg-surface-container rounded-lg p-3 hover:scale-115 hover:-translate-y-0.5 transition-[transform,background-color,color] duration-300 active:scale-95 flex items-center justify-center gap-2 border border-outline-variant/20 cursor-pointer"
        title="Book Now"
      >
        <span className="material-symbols-outlined text-[20px]">event_available</span>
        <span className="hidden lg:inline font-label-md">Book Now</span>
      </button>
    </div>
  );
}
