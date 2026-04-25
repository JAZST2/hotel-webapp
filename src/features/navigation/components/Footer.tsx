import Link from "next/link";
import { InstagramIcon, FacebookIcon, XIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-wide text-white mb-6 block hover:opacity-80 transition-opacity"
            >
              THE AURA
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              A sanctuary of quiet luxury, offering an unparalleled boutique
              hotel experience in the heart of New York City.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold mb-6 text-neutral-300">
              Explore
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Rooms & Suites", href: "/rooms" },
                { label: "Dining", href: "/dining-wellness#dining" },
                { label: "Wellness & Spa", href: "/dining-wellness#wellness" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold mb-6 text-neutral-300">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="text-sm text-neutral-400">
                123 Luxury Avenue, NY 10001
              </li>
              <li>
                <a
                  href="mailto:info@theaura.com"
                  className="text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  info@theaura.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-700 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-neutral-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} The Aura Hotel. All rights
            reserved.
          </p>
          <div className="flex space-x-4">
            {[
              { Icon: InstagramIcon, label: "Instagram" },
              { Icon: FacebookIcon, label: "Facebook" },
              { Icon: XIcon, label: "X (Twitter)" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                className="text-neutral-500 hover:text-white transition-colors"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
