import React, { useState } from 'react';
import { FAQ_ITEMS, toggleFaqIndex } from '../data/ciganaLuna';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'border-[#d4af37]/60 bg-[#1a0f2b]'
                : 'border-white/10 bg-[#150b23]'
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => toggleFaqIndex(prev, index))}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left text-[15px] sm:text-base font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] rounded-2xl"
            >
              <span>{item.question}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`h-5 w-5 shrink-0 text-[#d4af37] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : 'rotate-0'
                }`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-answer"
              data-open={isOpen ? 'true' : 'false'}
            >
              <div className="faq-answer-inner">
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-[#e5dcf0]">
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
