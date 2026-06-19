import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PACKAGES, PackageItem } from "../data";

interface NavbarProps {
  activeLink: string;
  setActiveLink: (link: string) => void;
  scrollToSection: (id: string) => void;
  onPackageClick: (pkg: PackageItem) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  showUI: boolean;
}

export function Navbar({
  activeLink,
  setActiveLink,
  scrollToSection,
  onPackageClick,
  currentPage,
  setCurrentPage,
  showUI
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const linksContainerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const activeLinkRef = useRef(activeLink);
  useEffect(() => {
    activeLinkRef.current = activeLink;
  }, [activeLink]);

  // Hover effect listener setup (only re-runs when currentPage changes)
  useEffect(() => {
    const container = linksContainerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const links = container.querySelectorAll(".nav-link");
    const ctx = gsap.context(() => {}); // context to track hover animations

    const getActiveLinkEl = (): HTMLElement | null => {
      const currentLinks = container.querySelectorAll(".nav-link");
      let found: HTMLElement | null = null;
      currentLinks.forEach((l) => {
        const isCurrentActive = l.getAttribute("data-link-name") === activeLinkRef.current;
        if (isCurrentActive) {
          found = l as HTMLElement;
        }
      });
      return found;
    };

    const updateIndicator = (target: HTMLElement, duration = 0.4) => {
      const { left: containerLeft } = container.getBoundingClientRect();
      const { left, width } = target.getBoundingClientRect();

      ctx.add(() => {
        gsap.to(indicator, {
          x: left - containerLeft,
          width: width,
          opacity: 1,
          duration: duration,
          ease: "power2.out",
          overwrite: "auto"
        });
      });
    };

    const onMouseEnter = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      updateIndicator(target, 0.3);
    };

    const onMouseLeaveContainer = () => {
      const activeEl = getActiveLinkEl();
      if (activeEl) {
        updateIndicator(activeEl, 0.4);
      } else {
        ctx.add(() => {
          gsap.to(indicator, {
            opacity: 0,
            duration: 0.35,
            ease: "power2.inOut",
            overwrite: "auto"
          });
        });
      }
    };

    // Position indicator on layout resize
    const initUnderline = () => {
      const activeEl = getActiveLinkEl();
      if (activeEl) {
        updateIndicator(activeEl, 0); // instant layout positioning
      } else {
        ctx.add(() => {
          gsap.set(indicator, { opacity: 0 });
        });
      }
    };

    const timer = setTimeout(initUnderline, 100);

    links.forEach((link) => {
      link.addEventListener("mouseenter", onMouseEnter as EventListener);
    });

    container.addEventListener("mouseleave", onMouseLeaveContainer);
    window.addEventListener("resize", initUnderline);

    return () => {
      ctx.revert();
      clearTimeout(timer);
      links.forEach((link) => {
        link.removeEventListener("mouseenter", onMouseEnter as EventListener);
      });
      container.removeEventListener("mouseleave", onMouseLeaveContainer);
      window.removeEventListener("resize", initUnderline);
    };
  }, [currentPage]);

  // Smoothly slide active indicator when activeLink changes (on scroll or click)
  useEffect(() => {
    const container = linksContainerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const getActiveLinkEl = (): HTMLElement | null => {
      const currentLinks = container.querySelectorAll(".nav-link");
      let found: HTMLElement | null = null;
      currentLinks.forEach((l) => {
        const isCurrentActive = l.getAttribute("data-link-name") === activeLink;
        if (isCurrentActive) {
          found = l as HTMLElement;
        }
      });
      return found;
    };

    const activeEl = getActiveLinkEl();
    if (activeEl) {
      const { left: containerLeft } = container.getBoundingClientRect();
      const { left, width } = activeEl.getBoundingClientRect();

      gsap.to(indicator, {
        x: left - containerLeft,
        width: width,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto"
      });
    } else {
      gsap.to(indicator, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        overwrite: "auto"
      });
    }
  }, [activeLink, currentPage]);

  // Handle link click actions safely with state update
  const handleLinkClick = (e: React.MouseEvent, label: string, sectionId?: string, specPackageId?: string) => {
    e.preventDefault();
    setActiveLink(label);
    setIsMobileMenuOpen(false);

    if (currentPage !== "home") {
      setCurrentPage("home");
      // Wait for page transition then scroll or select package
      setTimeout(() => {
        if (sectionId) scrollToSection(sectionId);
        if (specPackageId) {
          const pkg = PACKAGES.find((p) => p.id === specPackageId);
          if (pkg) onPackageClick(pkg);
        }
      }, 100);
    } else {
      if (sectionId) scrollToSection(sectionId);
      if (specPackageId) {
        const pkg = PACKAGES.find((p) => p.id === specPackageId);
        if (pkg) onPackageClick(pkg);
      }
    }
  };

  const handleBlogClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveLink("Blog");
    setIsMobileMenuOpen(false);
    setCurrentPage("blog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-mountain-gray/10 shadow-sm transition-[transform,opacity] duration-1000 ease-out ${
        (!showUI && currentPage === "home") ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex justify-between items-center h-20 px-4 md:px-margin-desktop max-w-max-width mx-auto w-full">
        
        {/* Brand Logo - Navigates back to home */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage("home");
            scrollToSection("hero-sec");
            setActiveLink("Destinations");
          }}
          className="font-display-lg text-headline-md font-bold text-forest-deep cursor-pointer focus:outline-none hover:opacity-85 transition-opacity"
        >
          Baturraden Paradise
        </button>

        {/* Desktop Navigation Links */}
        <div ref={linksContainerRef} className="hidden md:flex items-center gap-8 relative py-1">
          {/* Sliding underline indicator */}
          <div
            ref={indicatorRef}
            className="absolute bg-river-blue h-[3px] rounded-full pointer-events-none opacity-0 z-10 bottom-0"
            style={{ left: 0, width: 0 }}
          />

          <a
            className={`nav-link z-10 px-1 py-2 transition-colors duration-300 font-body-md text-sm font-semibold block ${
              activeLink === "Destinations"
                ? "text-river-blue"
                : "text-mountain-gray hover:text-river-blue"
            }`}
            data-link-name="Destinations"
            href="#"
            onClick={(e) => handleLinkClick(e, "Destinations", "bento-sec")}
          >
            Destinations
          </a>

          <a
            className={`nav-link z-10 px-1 py-2 transition-colors duration-300 font-body-md text-sm font-semibold block ${
              activeLink === "Recommendation"
                ? "text-river-blue"
                : "text-mountain-gray hover:text-river-blue"
            }`}
            data-link-name="Recommendation"
            href="#"
            onClick={(e) => handleLinkClick(e, "Recommendation", "featured-sec")}
          >
            Recommendation
          </a>

          <a
            className={`nav-link z-10 px-1 py-2 transition-colors duration-300 font-body-md text-sm font-semibold block ${
              activeLink === "About Us"
                ? "text-river-blue"
                : "text-mountain-gray hover:text-river-blue"
            }`}
            data-link-name="About Us"
            href="#"
            onClick={(e) => handleLinkClick(e, "About Us", "lead-sec")}
          >
            About Us
          </a>

          <a
            className={`nav-link z-10 px-1 py-2 transition-colors duration-300 font-body-md text-sm font-semibold block ${
              activeLink === "Blog"
                ? "text-river-blue"
                : "text-mountain-gray hover:text-river-blue"
            }`}
            data-link-name="Blog"
            href="#"
            onClick={handleBlogClick}
          >
            Blog
          </a>
        </div>

        {/* Mobile Menu Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-forest-deep focus:outline-none p-1.5 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-mountain-gray/10 backdrop-blur-md px-4 py-6 flex flex-col gap-4 shadow-lg text-left">
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "Destinations", "bento-sec")}
            className="text-left text-mountain-gray hover:text-river-blue font-semibold py-1 border-b border-gray-100 block"
          >
            Destinations
          </a>
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "Recommendation", "featured-sec")}
            className="text-left text-mountain-gray hover:text-river-blue font-semibold py-1 border-b border-gray-100 block"
          >
            Recommendation
          </a>
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "About Us", "lead-sec")}
            className="text-left text-mountain-gray hover:text-river-blue font-semibold py-1 border-b border-gray-100 block"
          >
            About Us
          </a>
          <a
            href="#"
            onClick={handleBlogClick}
            className="text-left text-mountain-gray hover:text-river-blue font-semibold py-1 block"
          >
            Blog
          </a>
        </div>
      )}
    </nav>
  );
}
