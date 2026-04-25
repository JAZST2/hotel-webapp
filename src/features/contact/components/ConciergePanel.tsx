import { Phone, Mail, MessageCircle } from "lucide-react";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Direct Line",
    value: "+1 (234) 567-890",
    href: "tel:+1234567890",
    note: "Available 24/7",
  },
  {
    icon: Mail,
    label: "Email",
    value: "concierge@theaura.com",
    href: "mailto:concierge@theaura.com",
    note: null,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+1 (234) 567-891",
    href: "#",
    note: "For quick requests during your stay",
  },
];

export function ConciergePanel() {
  return (
    <div className="bg-cream p-10 rounded-sm border border-neutral-100 shadow-soft">
      <h3 className="font-serif text-2xl text-charcoal mb-8 border-b border-neutral-200 pb-4">
        Concierge Desk
      </h3>

      <div className="space-y-8">
        {CONTACT_ITEMS.map((item) => (
          <div key={item.label} className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-neutral-200 text-charcoal shadow-sm shrink-0 group-hover:border-charcoal transition-colors">
              <item.icon size={16} />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-1">
                {item.label}
              </h4>
              <a
                href={item.href}
                className="text-base text-charcoal hover:text-neutral-600 transition-colors"
              >
                {item.value}
              </a>
              {item.note && (
                <p className="text-xs text-neutral-500 mt-1">{item.note}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
