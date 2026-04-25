"use client";

import Link from "next/link";
import { X, ArrowRight, Globe, Coins } from "lucide-react";
import { InstagramIcon, FacebookIcon, XIcon } from "@/components/ui/SocialIcons";
import type { NavLink } from "../types";

interface NavigationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
  currentPath: string;
}

const secondaryLinks = [
  { label: "About Us", href: "#" },
  { label: "Facilities", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Careers", href: "#" },
  { label: "FAQs", href: "/contact#faq" },
];

export function NavigationOverlay({
  isOpen,
  onClose,
  navLinks,
  currentPath,
}: NavigationOverlayProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[50] flex justify-end bg-charcoal/40 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-modal="true"
      role="dialog"
      aria-label="Navigation menu"
    >
      <div className="w-full md:w-[600px] lg:w-[700px] h-full bg-charcoal text-cream shadow-float flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-8 lg:px-16 py-8 border-b border-neutral-700/50">
          <span className="font-serif text-xl tracking-widest uppercase text-cream/70">
            Menu
          </span>
          <button
            onClick={onClose}
            className="text-cream hover:text-neutral-300 p-2 focus:outline-none transition-colors group"
            aria-label="Close menu"
          >
            <X
              size={24}
              className="group-hover:rotate-90 transition-transform duration-300"
            />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-8 lg:px-16 py-12 flex flex-col justify-between">
          {/* Primary nav links */}
          <nav className="space-y-8 lg:space-y-10 mb-16" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <div
                  key={link.href}
                  className={`group ${isActive ? "relative pl-6 border-l-2 border-cream" : ""}`}
                >
                  {isActive && (
                    <span className="absolute -left-[3px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cream" />
                  )}
                  <Link href={link.href} onClick={onClose} className="block">
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium tracking-tight mb-2 hover:opacity-80 transition-opacity">
                      {link.label}
                    </h2>
                    {link.description && (
                      <p className="text-neutral-400 text-sm font-light tracking-wide group-hover:text-neutral-300 transition-colors">
                        {link.description}
                      </p>
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Secondary links + preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-neutral-700/50">
            <div>
              <h3 className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-6">
                Explore More
              </h3>
              <ul className="space-y-4">
                {secondaryLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-sm text-neutral-300 hover:text-cream transition-colors flex items-center gap-2"
                    >
                      <ArrowRight size={10} className="opacity-50" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between">
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-6">
                  Preferences
                </h3>
                <div className="flex flex-col space-y-4">
                  <button className="flex items-center justify-between text-sm text-neutral-300 hover:text-cream transition-colors border-b border-neutral-700/50 pb-2 group">
                    <span className="flex items-center gap-3">
                      <Globe size={14} className="text-neutral-500 group-hover:text-cream transition-colors" />
                      Language
                    </span>
                    <span className="text-xs text-neutral-500">EN</span>
                  </button>
                  <button className="flex items-center justify-between text-sm text-neutral-300 hover:text-cream transition-colors border-b border-neutral-700/50 pb-2 group">
                    <span className="flex items-center gap-3">
                      <Coins size={14} className="text-neutral-500 group-hover:text-cream transition-colors" />
                      Currency
                    </span>
                    <span className="text-xs text-neutral-500">USD</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-4">
                  Connect
                </h3>
                <div className="flex space-x-4">
                  {[
                    { Icon: InstagramIcon, label: "Instagram" },
                    { Icon: FacebookIcon, label: "Facebook" },
                    { Icon: XIcon, label: "X (Twitter)" },
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-cream hover:border-cream transition-all hover:scale-105"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking CTA footer */}
        <div className="p-8 lg:p-12 bg-neutral-900 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm text-neutral-400 mb-1">
                Ready to experience The Aura?
              </p>
              <p className="text-xs text-neutral-500">
                Best rates guaranteed when you book direct.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full sm:w-auto bg-cream text-charcoal py-4 px-10 text-sm font-semibold hover:bg-white transition-colors rounded-[2px] shadow-float tracking-wide"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
