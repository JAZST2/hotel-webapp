"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border border-neutral-200 rounded-sm">
            <button
              onClick={() => toggle(item.id)}
              className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-charcoal group-hover:text-neutral-600 transition-colors pr-4">
                {item.question}
              </span>
              {isOpen ? (
                <Minus size={14} className="text-neutral-400 shrink-0" />
              ) : (
                <Plus size={14} className="text-neutral-400 shrink-0" />
              )}
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
