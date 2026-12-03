"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_META } from "@/data/site-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { cn } from "@/lib/utils";

interface MegaMenuLink {
  title: string;
  description: string;
  href: string;
}

interface MegaMenuCategory {
  label: string;
  items: MegaMenuLink[];
}

interface MegaMenuFeatured {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

interface NavDropdownConfig {
  id: string;
  label: string;
  href?: string;
  categories?: MegaMenuCategory[];
  featured?: MegaMenuFeatured;
}

const NAV_CONFIG: NavDropdownConfig[] = [
  {
    id: "services",
    label: "Services",
    categories: [
      {
        label: "Clinic Growth & Ads",
        items: [
          {
            title: "Clinic Social Media",
            description: "Instagram, Facebook, TikTok & doctor-led content",
            href: "/services/clinic-social-media-marketing",
          },
          {
            title: "Google Ads for Clinics",
            description: "High-intent medical SEM & appointment capture",
            href: "/services/google-ads-for-clinics",
          },
          {
            title: "Meta Ads for Clinics",
            description: "Revenue-led Facebook & IG ads with in-house creatives",
            href: "/services/meta-ads-for-clinics",
          },
        ],
      },
      {
        label: "Search, Maps & AI",
        items: [
          {
            title: "Medical SEO, GEO & AEO",
            description: "Discoverability on Google, ChatGPT, Gemini & Perplexity",
            href: "/services/medical-seo-geo-aeo",
          },
          {
            title: "Google Business Profile",
            description: "Google Maps Local Pack & multi-location visibility",
            href: "/services/google-business-profile-for-clinics",
          },
          {
            title: "ChatGPT & AI Advertising",
            description: "AI search visibility & Singapore policy readiness",
            href: "/services/chatgpt-ai-advertising-for-clinics",
          },
        ],
      },
      {
        label: "Brands & Websites",
        items: [
          {
            title: "Healthcare & Pharma Brands",
            description: "B2B doctor collaborations & B2C consumer campaigns",
            href: "/services/healthcare-pharmaceutical-brand-marketing",
          },
          {
            title: "Medical Website Design",
            description: "Custom clinic & pharma websites built for enquiries",
            href: "/services/medical-clinic-healthcare-website-design",
          },
          {
            title: "All Healthcare Services",
            description: "Integrated healthcare marketing strategy & production",
            href: "/services",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Integrated Strategy",
      title:
        "Everything your healthcare brand needs to grow — across search, AI, social & paid media.",
      ctaLabel: "Explore all services",
      ctaHref: "/services",
      image: "/images/clinics/aesthetic-clinic.jpg",
    },
  },
  {
    id: "clinics",
    label: "Clinics",
    categories: [
      {
        label: "Medical Specialties",
        items: [
          {
            title: "Aesthetic Clinic",
            description: "Treatment positioning, doctor reels & compliant ads",
            href: "/clinics/aesthetic-clinic",
          },
          {
            title: "Orthopaedic Clinic",
            description: "Condition-led search visibility & specialist trust",
            href: "/clinics/orthopedic-clinic",
          },
          {
            title: "Dental Clinic",
            description: "Local Maps SEO, implants & neighbourhood growth",
            href: "/clinics/dental-clinic",
          },
          {
            title: "Eye Clinic",
            description: "Cataract, myopia & multilingual patient education",
            href: "/clinics/eye-clinic",
          },
          {
            title: "Paediatric Clinic",
            description: "Parent-focused local search & warm doctor content",
            href: "/clinics/paediatric-clinic",
          },
          {
            title: "All Clinic Specialties",
            description: "Explore every healthcare sector we serve",
            href: "/clinics",
          },
        ],
      },
      {
        label: "Who We Work With",
        items: [
          {
            title: "Doctors & Specialists",
            description: "Personal branding, medical storytelling & authority",
            href: "/clinics/doctors-specialists",
          },
          {
            title: "Medical Groups & Chains",
            description: "Multi-branch governance & location acquisition",
            href: "/clinics/medical-groups",
          },
          {
            title: "Newly Established Clinics",
            description: "12-week pre-launch websites, Maps & launch media",
            href: "/clinics/new-clinics",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "100+ Healthcare Brands",
      title:
        "A decade of healthcare marketing experience across Singapore & Malaysia.",
      ctaLabel: "Explore clinic specialties",
      ctaHref: "/clinics",
      image: "/images/clinics/medical-group.jpg",
    },
  },
  {
    id: "work",
    label: "Work",
    categories: [
      {
        label: "Featured Cases",
        items: [
          {
            title: "EZRA Clinic",
            description: "#EzraConversations women's health series with Dr Michelle Chia",
            href: "/case-studies/ezra-clinic",
          },
          {
            title: "Illumia Medical",
            description: "Medical aesthetics brand repositioning & paid reach",
            href: "/case-studies/illumia-medical",
          },
          {
            title: "DermAlly Specialist Skin",
            description: "Central & east Singapore search + eczema education",
            href: "/case-studies/dermally",
          },
        ],
      },
      {
        label: "More Clinics",
        items: [
          {
            title: "Papilla Hair Care",
            description: "Launching Salmon PDRN hair treatment in Singapore",
            href: "/case-studies/papilla",
          },
          {
            title: "MSDermatology",
            description: "Mohs surgery positioning & GP referral workshops",
            href: "/case-studies/msdermatology",
          },
          {
            title: "All 9 Case Studies",
            description: "Filter our verified portfolio by clinic specialty",
            href: "/case-studies",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Verified Portfolio",
      title:
        "Real Singapore & Malaysia clinics, documented goals, and delivered scope.",
      ctaLabel: "Browse all 9 cases",
      ctaHref: "/case-studies",
      image: "/images/clinics/specialist-clinic.jpg",
    },
  },
  {
    id: "resources",
    label: "Resources",
    categories: [
      {
        label: "Healthcare Guides",
        items: [
          {
            title: "Beyond Social Media Growth",
            description: "Connecting marketing spend to enquiries & clinic revenue",
            href: "/resources/beyond-social-media-growing-your-clinic",
          },
          {
            title: "SEO, GEO & AEO Playbook",
            description: "How AI search is changing patient discovery in Singapore",
            href: "/resources/seo-geo-aeo-future-of-healthcare-search",
          },
          {
            title: "HCSA Advertising Guide",
            description: "Navigating Singapore MOH & HCSA boundaries for clinics",
            href: "/resources/hcsa-advertising-regulations-singapore-clinics",
          },
        ],
      },
      {
        label: "Pharma & Quick Links",
        items: [
          {
            title: "B2B vs B2C Pharma Guide",
            description: "Engaging doctors, HCPs & eligible consumer audiences",
            href: "/resources/b2b-vs-b2c-healthcare-pharmaceutical-marketing",
          },
          {
            title: "Clinic Marketing FAQs",
            description: "Answers on HCSA compliance, languages & channels",
            href: "/#faq",
          },
          {
            title: "All Healthcare Resources",
            description: "Browse clinical playbooks, films & compliance briefs",
            href: "/resources",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Healthcare Playbooks",
      title:
        "Practical guides written exclusively for medical clinics and healthcare teams.",
      ctaLabel: "Read healthcare guides",
      ctaHref: "/resources",
      image: "/images/articles/doctor-tablet.jpg",
    },
  },
  {
    id: "about",
    label: "About",
    href: "/about",
  },
];

const TOP_DESTINATIONS: Record<string, string> = {
  services: "/services",
  clinics: "/clinics",
  work: "/case-studies",
  resources: "/resources",
  about: "/about",
};

export function XweatherNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [navTheme, setNavTheme] = useState<"dark" | "light">("light");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  // Sync theme strictly with dark sections in viewport (defaults light across bright hero/body, switches dark over footer)
  useEffect(() => {
    const evaluateTheme = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]'
      );
      let overDark = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 52 && rect.bottom >= 52) {
          overDark = true;
        }
      });
      setNavTheme(overDark ? "dark" : "light");
    };

    evaluateTheme();
    window.addEventListener("scroll", evaluateTheme, { passive: true });
    window.addEventListener("resize", evaluateTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", evaluateTheme);
      window.removeEventListener("resize", evaluateTheme);
    };
  }, [pathname]);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Close on Escape or outside click
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll on mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeDropdown = NAV_CONFIG.find((n) => n.id === openMenu);
  const isDark = navTheme === "dark";

  const quickSearchItems = [
    { label: "Clinic Social Media Marketing", href: "/services/clinic-social-media-marketing", tag: "Service" },
    { label: "Google Ads for Clinics", href: "/services/google-ads-for-clinics", tag: "Service" },
    { label: "Meta Ads for Clinics", href: "/services/meta-ads-for-clinics", tag: "Service" },
    { label: "Medical SEO, GEO & AEO", href: "/services/medical-seo-geo-aeo", tag: "Service" },
    { label: "Google Business Profile", href: "/services/google-business-profile-for-clinics", tag: "Service" },
    { label: "ChatGPT & AI Advertising", href: "/services/chatgpt-ai-advertising-for-clinics", tag: "Service" },
    { label: "Aesthetic Clinic Marketing", href: "/clinics/aesthetic-clinic", tag: "Clinic" },
    { label: "Orthopaedic Clinic Marketing", href: "/clinics/orthopedic-clinic", tag: "Clinic" },
    { label: "Dental Clinic Marketing", href: "/clinics/dental-clinic", tag: "Clinic" },
    { label: "Eye Clinic Marketing", href: "/clinics/eye-clinic", tag: "Clinic" },
    { label: "Paediatric Clinic Marketing", href: "/clinics/paediatric-clinic", tag: "Clinic" },
    { label: "EZRA Clinic Case Study", href: "/case-studies/ezra-clinic", tag: "Work" },
    { label: "DermAlly Specialist Skin", href: "/case-studies/dermally", tag: "Work" },
    { label: "HCSA Advertising Compliance Guide", href: "/resources/hcsa-advertising-regulations-singapore-clinics", tag: "Guide" },
    { label: "SEO, GEO & AEO Playbook", href: "/resources/seo-geo-aeo-future-of-healthcare-search", tag: "Guide" },
    { label: "Book a Strategy Session", href: "/contact", tag: "Contact" },
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isOverlayOpen = Boolean(openMenu || searchOpen || mobileOpen);

  return (
    <>
      {/* Exact Xweather full-screen page blur overlay (10px blur, 200ms cubic-bezier) */}
      <div
        aria-hidden="true"
        onClick={() => {
          setOpenMenu(null);
          setSearchOpen(false);
          setMobileOpen(false);
        }}
        className={cn(
          "fixed inset-0 z-40 bg-[#07191F]/15 backdrop-blur-[10px] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]",
          isOverlayOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        )}
      />

      <header
        ref={headerRef}
        data-theme={navTheme}
        onMouseLeave={() => setOpenMenu(null)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] backdrop-blur-xl transition-colors duration-300",
          isDark
            ? scrolled || openMenu
              ? "bg-[#07191F]/90 text-white"
              : "bg-[#07191F]/35 text-white"
            : scrolled || openMenu
              ? "bg-[#F7F8F7]/92 text-[#062830]"
              : "bg-[#F7F8F7]/85 text-[#062830]"
        )}
      >
      <div className="xweather-container h-full">
        <div
          className={cn(
            "relative grid h-full grid-cols-[1fr_auto] items-center gap-4 border-b transition-colors duration-300 xl:grid-cols-[1fr_auto_1fr] xl:gap-6",
            isDark ? "border-white/20" : "border-[#062830]/15"
          )}
        >
          {/* Left: Brand Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="Fiture Health home"
              className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
            >
              <img
                src={MEDIA_ASSETS.brandLogoWordmark.src}
                alt="Fiture Health"
                className={cn(
                  "h-6 w-auto object-contain transition-all duration-200 md:h-7",
                  isDark && "brightness-0 invert"
                )}
              />
            </Link>
          </div>

          {/* Center: Xweather-style Navigation Menu (Desktop >= xl) */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center xl:flex"
          >
            <ul className="flex h-full items-center gap-5 2xl:gap-7">
              {NAV_CONFIG.map((item) => {
                const isOpen = openMenu === item.id;
                if (!item.categories && item.href) {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.id} className="flex h-full items-center">
                      <Link
                        href={item.href}
                        className={cn(
                          "inline-flex h-full items-center border-b py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200",
                          isDark
                            ? isActive
                              ? "border-white text-white"
                              : "border-transparent text-[#E8F3F1] hover:border-white hover:text-white"
                            : isActive
                              ? "border-[#062830] text-[#062830]"
                              : "border-transparent text-[#062830]/85 hover:border-[#062830] hover:text-[#062830]"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                const topHref = item.href ?? TOP_DESTINATIONS[item.id] ?? "/";

                return (
                  <li
                    key={item.id}
                    className="flex h-full items-center"
                    onMouseEnter={() => {
                      if (openMenu !== item.id) {
                        hoverOpenedAtRef.current = Date.now();
                        setOpenMenu(item.id);
                      }
                    }}
                  >
                    <Link
                      href={topHref}
                      aria-expanded={isOpen}
                      onClick={() => {
                        setOpenMenu(null);
                        if (pathname === topHref) {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className={cn(
                        "group inline-flex h-full cursor-pointer items-center gap-1.5 border-b py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 focus:outline-none",
                        isDark
                          ? isOpen
                            ? "border-white text-white"
                            : "border-transparent text-[#E8F3F1] hover:border-white hover:text-white"
                          : isOpen
                            ? "border-[#062830] text-[#062830]"
                            : "border-transparent text-[#062830]/85 hover:border-[#062830] hover:text-[#062830]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Xweather-style Utility Controls + Mint CTA */}
          <div className="flex items-center justify-end gap-2">
            {/* Desktop Search icon */}
            <button
              type="button"
              title="Search services & case studies"
              aria-label="Search Fiture Health"
              onClick={() => {
                setOpenMenu(null);
                setSearchOpen((prev) => !prev);
              }}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center transition-colors duration-200",
                "rounded-full border xl:rounded-lg xl:border-transparent",
                isDark
                  ? "border-white/15 text-white hover:bg-white/10"
                  : "border-[#062830]/15 text-[#062830] hover:bg-[#062830]/8"
              )}
            >
              <Search className="h-4 w-4" />
            </button>

            {/* WhatsApp Quick Link (labeled on desktop so visitors never guess) */}
            <a
              href={SITE_META.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp Singapore"
              aria-label="Message Fiture Health on WhatsApp"
              className={cn(
                "flex h-9 w-9 items-center justify-center gap-1.5 transition-colors duration-200",
                "rounded-full border xl:w-auto xl:rounded-lg xl:border-transparent xl:px-3 xl:text-[15px] xl:font-medium",
                isDark
                  ? "border-white/15 text-white hover:bg-white/10"
                  : "border-[#062830]/15 text-[#062830] hover:bg-[#062830]/8"
              )}
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            {/* Desktop secondary text-arrow link */}
            <Link
              href="/case-studies"
              className={cn(
                "hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 xl:inline-flex",
                isDark
                  ? "text-white hover:bg-white/10"
                  : "text-[#1D323A] hover:bg-[#1D323A]/8"
              )}
            >
              <span>View clinic work</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>

            {/* Desktop primary CTA */}
            <Link
              href={isHome ? "/#get-started" : "/contact"}
              className={cn(
                "tactile-btn hidden h-10 px-4 text-[15px] xl:inline-flex",
                isDark ? "tactile-btn-mint" : "tactile-btn-primary"
              )}
            >
              <span>Contact</span>
              <span className="tactile-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              </span>
            </Link>

            {/* Mobile Hamburger Button (exact Xweather circular ghost button) */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 xl:hidden",
                mobileOpen
                  ? "border-white bg-white text-[#062830]"
                  : isDark
                    ? "border-white/15 text-white hover:bg-white hover:text-[#062830]"
                    : "border-[#062830]/15 text-[#062830] hover:bg-[#062830] hover:text-white"
              )}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Desktop Xweather Mega-Menu Panel */}
          {activeDropdown && activeDropdown.categories && (
            <div
              key={activeDropdown.id}
              className="nav-dropdown-enter absolute top-full -left-4 -right-4 hidden pt-2 xl:block 2xl:-left-8 2xl:-right-8"
              onMouseEnter={() => setOpenMenu(activeDropdown.id)}
            >
              <div className="flex flex-row gap-8 rounded-lg border border-[#062830]/10 bg-white p-7 text-[#062830] shadow-[0_32px_70px_-24px_rgba(6,40,48,0.35)] 2xl:p-8">
                {/* Left categories column */}
                <div className="flex-1 space-y-6">
                  {activeDropdown.categories.map((cat, idx) => (
                    <div
                      key={cat.label}
                      className={cn(
                        "flex gap-6",
                        idx < activeDropdown.categories!.length - 1 &&
                          "border-b border-[#062830]/10 pb-6"
                      )}
                    >
                      <h4 className="font-mono-tech w-44 shrink-0 pt-0.5 text-[13px] font-medium tracking-[-0.01em] text-[#506C73]">
                        {cat.label}
                      </h4>
                      <div className="grid flex-1 grid-cols-3 gap-x-6 gap-y-4">
                        {cat.items.map((link) => (
                          <Link
                            key={link.title}
                            href={link.href}
                            onClick={() => setOpenMenu(null)}
                            className="group block rounded-md p-1.5 -m-1.5 transition-colors hover:bg-[#F7F8F7]"
                          >
                            <p className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-[#062830] transition-colors group-hover:text-[#0A7B88]">
                              {link.title}
                            </p>
                            <p className="mt-1 text-[13.5px] leading-snug text-[#506C73]">
                              {link.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right featured bright Fiture brand card */}
                {activeDropdown.featured && (
                  <div className="relative flex w-76 shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-[#CFE5E2] bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#BCE0EE] p-6 text-[#1D323A] 2xl:w-84">
                    <img
                      src={activeDropdown.featured.image}
                      alt={activeDropdown.featured.eyebrow}
                      className="absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-multiply"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#E9F2F0] via-[#E9F2F0]/80 to-[#BCE0EE]/35" />

                    <div className="relative z-10 flex items-center gap-2 text-[#07A3B1]">
                      <Sparkles className="h-5 w-5" />
                      <span className="font-mono-tech text-xs font-semibold">
                        {activeDropdown.featured.eyebrow}
                      </span>
                    </div>

                    <div className="relative z-10 mt-20 space-y-4">
                      <p className="text-[15px] leading-snug font-medium text-[#1D323A]">
                        {activeDropdown.featured.title}
                      </p>
                      <Link
                        href={activeDropdown.featured.ctaHref}
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex h-9 items-center justify-center rounded-lg bg-[#07A3B1] px-4 text-sm font-medium tracking-tight text-white transition-colors hover:bg-[#068996]"
                      >
                        {activeDropdown.featured.ctaLabel}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Search Popover */}
          {searchOpen && (
            <div className="absolute top-full right-0 mt-2 w-full max-w-md rounded-lg border border-[#062830]/12 bg-white p-4 text-[#062830] shadow-2xl">
              <div className="flex items-center gap-2 border-b border-[#062830]/10 pb-3">
                <Search className="h-4 w-4 text-[#506C73]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services, clinic cases, HCSA guides..."
                  className="w-full bg-transparent text-sm text-[#062830] placeholder:text-[#506C73] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="cursor-pointer rounded p-1 text-[#506C73] hover:bg-[#F7F8F7] hover:text-[#062830]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {quickSearchItems.length > 0 ? (
                <ul className="mt-2 max-h-64 space-y-1 overflow-y-auto">
                  {quickSearchItems.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-md px-2.5 py-2 text-sm text-[#062830] transition-colors hover:bg-[#EFF3F2]"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-tech text-[11px] text-[#0A7B88]">
                          {item.tag}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-3 rounded-lg bg-[#F7F8F7] p-4 text-center">
                  <p className="text-sm font-medium text-[#062830]">
                    No results found for &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#506C73]">
                    Try searching for Medical SEO, video production, HCSA, or
                    clinic case studies.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="cursor-pointer rounded-md border border-[#CBD7D4] bg-white px-3 py-1.5 text-xs font-medium text-[#062830] transition-colors hover:bg-[#EFF3F2]"
                    >
                      Clear search
                    </button>
                    <Link
                      href="/services"
                      onClick={() => setSearchOpen(false)}
                      className="rounded-md bg-[#064E59] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#07191F]"
                    >
                      Browse services
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Floating White Drawer (exact Xweather mobile menu card) */}
      {mobileOpen && (
        <div
          className="fixed inset-x-4 top-[calc(var(--header-height)+12px)] z-50 flex h-[calc(100svh-var(--header-height)-28px)] flex-col overflow-hidden rounded-lg border border-[#062830]/12 bg-white text-[#062830] shadow-2xl xl:hidden"
          role="dialog"
          aria-label="Mobile menu"
        >
          <div className="flex-1 overflow-y-auto px-4 py-2">
            {NAV_CONFIG.map((item) => {
              if (!item.categories && item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-[#062830]/10 py-4 text-base font-normal text-[#062830]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#506C73]" />
                  </Link>
                );
              }

              const expanded = mobileAccordion === item.id;
              const mobileHref = item.href ?? TOP_DESTINATIONS[item.id] ?? "/";
              return (
                <div
                  key={item.id}
                  className="border-b border-[#062830]/10 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={mobileHref}
                      onClick={() => {
                        setMobileOpen(false);
                        if (pathname === mobileHref) {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className="flex-1 py-4 text-base font-normal text-[#062830] transition-colors active:text-[#0A7B88]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileAccordion(expanded ? null : item.id)
                      }
                      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#506C73] transition-colors hover:bg-[#062830]/5 active:bg-[#062830]/10"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                  </div>
                  {expanded && item.categories && (
                    <div className="space-y-4 pb-4">
                      {item.categories.map((cat) => (
                        <div key={cat.label}>
                          <p className="font-mono-tech mb-2 text-xs text-[#506C73]">
                            {cat.label}
                          </p>
                          <div className="space-y-2.5 pl-1">
                            {cat.items.map((link) => (
                              <Link
                                key={link.title}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="block"
                              >
                                <p className="text-sm font-medium text-[#062830]">
                                  {link.title}
                                </p>
                                <p className="text-xs text-[#506C73]">
                                  {link.description}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Mobile Drawer Footer (exact Xweather bottom bar) */}
          <div className="mx-4 flex items-center gap-3 border-t border-[#D9E2E0] py-4">
            <Link
              href={isHome ? "/#get-started" : "/contact"}
              onClick={() => setMobileOpen(false)}
              className="tactile-btn tactile-btn-primary h-10 flex-1 px-4 text-sm"
            >
              <span>Contact</span>
              <span className="tactile-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              </span>
            </Link>
            <Link
              href="/case-studies"
              onClick={() => setMobileOpen(false)}
              className="tactile-btn tactile-btn-secondary h-10 flex-1 px-3 text-sm"
            >
              <span>Clinic work</span>
              <span className="tactile-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
