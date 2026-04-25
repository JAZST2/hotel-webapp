"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useNavigationMenu } from "../hooks/useNavigationMenu";
import { NavigationOverlay } from "./NavigationOverlay";
import type { NavLink } from "../types";

const NAV_LINKS: NavLink[] = [
  { label: "Homepage", href: "/", description: "Return to our sanctuary." },
  { label: "Rooms & Suites", href: "/rooms", description: "Discover your private retreat." },
  { label: "Dining & Wellness", href: "/dining-wellness", description: "Culinary excellence and holistic spa." },
  { label: "Contact Us", href: "/contact", description: "Get in touch with our concierge." },
];

export function Header() {
  const pathname = usePathname();
  const { isOpen, open, close } = useNavigationMenu();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-cream/90 backdrop-blur-md border-b border-neutral-200 transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl font-semibold tracking-wide text-charcoal hover:opacity-80 transition-opacity"
          >
            THE AURA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "text-sm transition-colors",
                    isActive
                      ? "font-medium text-charcoal border-b border-charcoal pb-1"
                      : "text-neutral-500 hover:text-charcoal",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <button className="hidden md:block bg-charcoal text-white px-6 py-2.5 text-sm font-medium hover:bg-neutral-800 transition-colors rounded-[2px]">
              Book Now
            </button>
            <button
              onClick={open}
              className="text-charcoal p-2 focus:outline-none"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <NavigationOverlay
        isOpen={isOpen}
        onClose={close}
        navLinks={NAV_LINKS}
        currentPath={pathname}
      />
    </>
  );
}
