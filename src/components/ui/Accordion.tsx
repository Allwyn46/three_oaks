import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface AccordionProps {
  readonly items: readonly AccordionItemData[];
  readonly allowMultiple?: boolean;
  readonly className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  className = '',
}) => {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set<string>(allowMultiple ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={`flex flex-col space-y-3 ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`faq-item rounded-xl bg-surface-card border transition-all duration-200 overflow-hidden ${
              isOpen ? 'border-primary/50' : 'border-border-subtle'
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full p-6 text-left flex items-center justify-between gap-4 font-headline-sm text-headline-sm text-text-primary font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span data-split="lines">{item.question}</span>
              <span
                className={`text-text-muted transition-transform duration-300 shrink-0 ${
                  isOpen ? 'rotate-180 text-primary' : 'rotate-0'
                }`}
              >
                <ChevronDown className="w-5 h-5" />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="font-body-md text-body-md text-text-muted px-6 pb-6 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
