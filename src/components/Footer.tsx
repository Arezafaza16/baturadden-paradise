import React from "react";
import { PACKAGES, PackageItem } from "../data";

interface FooterProps {
  scrollToSection: (id: string) => void;
  onPackageClick: (pkg: PackageItem) => void;
  setCurrentPage?: (page: string) => void;
}

export function Footer({ scrollToSection, onPackageClick, setCurrentPage }: FooterProps) {
  const handleExploreClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage("home");
    }
    setTimeout(() => {
      scrollToSection(targetId);
    }, 50);
  };

  const handlePackagePreselect = (e: React.MouseEvent, packageId: string) => {
    e.preventDefault();
    const pkg = PACKAGES.find((p) => p.id === packageId);
    if (pkg) {
      if (setCurrentPage) {
        setCurrentPage("home");
      }
      setTimeout(() => {
        scrollToSection("featured-sec");
        onPackageClick(pkg);
      }, 50);
    }
  };

  return (
    <footer className="bg-surface-container-highest w-full py-20 border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-margin-desktop max-w-max-width mx-auto text-left">
        
        <div className="col-span-1 md:col-span-1">
          <h3 className="font-display-lg text-xl sm:text-2xl font-bold text-forest-deep mb-4">
            Baturraden Paradise
          </h3>
          <p className="text-on-surface-variant font-body-md text-sm sm:text-base leading-relaxed mb-6 max-w-xs text-mountain-gray">
            Information center, hotel reservation, jeep adventure, outbound, and the most complete and trusted tour service in Baturraden, Banyumas.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-river-blue/10 hover:bg-river-blue hover:text-white flex items-center justify-center text-river-blue transition-colors shadow-sm"
              aria-label="Instagram"
            >
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-river-blue/10 hover:bg-river-blue hover:text-white flex items-center justify-center text-river-blue transition-colors shadow-sm"
              aria-label="Facebook"
            >
              <span className="material-symbols-outlined text-[18px]">public</span>
            </a>
            <a
              href="mailto:hello@baturradenparadise.com"
              className="w-10 h-10 rounded-full bg-river-blue/10 hover:bg-river-blue hover:text-white flex items-center justify-center text-river-blue transition-colors shadow-sm"
              aria-label="Email"
            >
              <span className="material-symbols-outlined text-[18px]">mail</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-headline-md text-base sm:text-lg font-bold mb-6 text-on-surface text-forest-deep border-b border-gray-200/50 pb-2 max-w-[120px]">
            Explore
          </h4>
          <ul className="space-y-4 text-sm font-semibold text-mountain-gray">
            <li>
              <button
                onClick={(e) => handleExploreClick(e, "bento-sec")}
                className="hover:text-river-blue transition-colors cursor-pointer text-left focus:outline-none"
              >
                Featured Destinations
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleExploreClick(e, "featured-sec")}
                className="hover:text-river-blue transition-colors cursor-pointer text-left focus:outline-none"
              >
                Popular Tour Packages
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handlePackagePreselect(e, "jungle_offroad")}
                className="hover:text-river-blue transition-colors cursor-pointer text-left focus:outline-none"
              >
                Jeep Adventure Extreme
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleExploreClick(e, "lead-sec")}
                className="hover:text-river-blue transition-colors cursor-pointer text-left focus:outline-none"
              >
                Corporate Gathering Services
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline-md text-base sm:text-lg font-bold mb-6 text-on-surface text-forest-deep border-b border-gray-200/50 pb-2 max-w-[120px]">
            Legal &amp; Info
          </h4>
          <ul className="space-y-4 text-sm font-semibold text-mountain-gray">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-river-blue hover:underline decoration-river-blue/35 transition-colors"
              >
                Instagram @infobaturraden
              </a>
            </li>
            <li>
              <button
                onClick={(e) => handleExploreClick(e, "lead-sec")}
                className="hover:text-river-blue transition-colors cursor-pointer text-left focus:outline-none"
              >
                Contact Us / CS Support
              </button>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="hover:text-river-blue transition-colors"
              >
                Customer Feedback &amp; Suggestions
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="hover:text-river-blue transition-colors"
              >
                Privacy Policy &amp; Terms
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline-md text-base sm:text-lg font-bold mb-6 text-on-surface text-forest-deep border-b border-gray-200/50 pb-2 max-w-[120px]">
            Office
          </h4>
          <p className="text-on-surface-variant text-sm text-mountain-gray leading-relaxed mb-4">
            Jl. Raya Baturraden No. 12
            <br />
            Kec. Baturraden, Purwokerto, Banyumas
            <br />
            Jawa Tengah 53151, Indonesia
          </p>
          <div className="space-y-1.5 text-xs font-semibold text-forest-deep bg-white/40 p-3.5 rounded-xl border border-outline-variant/15 max-w-xs">
            <p className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-river-blue">mail</span>
              hello@baturradenparadise.com
            </p>
            <p className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-moss-accent">phone_in_talk</span>
              WA: +62 812-3456-7890
            </p>
          </div>
        </div>

      </div>

      <div className="mt-16 pt-8 border-t border-outline-variant/20 px-4 md:px-margin-desktop max-w-max-width mx-auto text-center">
        <p className="text-mountain-gray text-xs sm:text-sm font-medium">
          &copy; {new Date().getFullYear()} Baturraden Paradise. All rights reserved. Made for cinematic high-end Indonesia tourism.
        </p>
      </div>
    </footer>
  );
}
