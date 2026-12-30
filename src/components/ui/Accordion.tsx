import React from 'react';
import { MaterialIcon } from './MaterialIcon';

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
  defaultOpen?: boolean;
}

interface AccordionGroupProps {
  items: AccordionItem[];
  className?: string;
}

/**
 * Reusable accordion group aligned with Stitch components/accordion.html.
 */
export function AccordionGroup({ items, className = '' }: AccordionGroupProps) {
  return (
    <div
      data-component-id="accordion-group"
      data-component-type="accordion"
      data-component-variant="group"
      className={`flex flex-col divide-y divide-light-outline-variant rounded-md border border-light-outline-variant bg-light-surface ${className}`.trim()}
    >
      {items.map((item) => (
        <details key={item.id} className="group" open={item.defaultOpen}>
          <summary className="flex items-center justify-between gap-3 md:gap-4 px-4 py-3.5 md:px-5 md:py-4 cursor-pointer list-none font-title text-title-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change">
            <span data-design-text-token="title-md">{item.question}</span>
            <MaterialIcon
              name="expand_more"
              className="text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
            />
          </summary>
          <div className="px-4 pb-4 md:px-5 md:pb-5 pt-1">
            <div
              data-design-text-token="body-md"
              className="font-body text-body-sm md:text-body-md text-light-on-surface-variant"
            >
              {item.answer}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
