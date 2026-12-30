import React, { useState } from 'react';
import { FAQS } from '../data/products';

export function CraftAndFaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="craft" className="py-20 sm:py-24 bg-linen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
        {/* Left: Craft & Quality Editorial Note */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold">
            Craft &amp; Quality
          </p>
          <h2 className="font-serif text-4xl font-semibold text-charcoal leading-tight">
            Direct Import, Locally Inspected
          </h2>
          <p className="text-sm sm:text-base text-stone leading-relaxed">
            We partner directly with trusted stone workshops to source genuine natural crystal
            beads—removing unnecessary retail markups while keeping quality uncompromising.
          </p>
          <p className="text-sm sm:text-base text-stone leading-relaxed">
            Before any mala reaches you, every strand is individually checked in Sri Lanka for
            bead coolness, natural weight, smooth drill holes, cord tension, and tassel alignment.
            Subtle variations in veining, cloudiness, and color tone are the unmistakable signature
            of real earth-formed stone.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl bg-sand border border-hairline p-4">
              <p className="font-serif text-3xl font-semibold text-charcoal">108</p>
              <p className="text-xs text-stone mt-1">Exact count + guru bead</p>
            </div>
            <div className="rounded-2xl bg-sand border border-hairline p-4">
              <p className="font-serif text-3xl font-semibold text-charcoal">1–4</p>
              <p className="text-xs text-stone mt-1">Days · Colombo 1–2 / Islandwide 2–4</p>
            </div>
          </div>
        </div>

        {/* Right: Smooth FAQ Accordion */}
        <div id="faq" className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold mb-2.5">
            Common Questions
          </p>
          <h3 className="font-serif text-3xl font-semibold text-charcoal mb-6">
            Frequently Asked Questions
          </h3>

          <div className="divide-y divide-hairline border-y border-hairline">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className={`accordion-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between text-left gap-4 focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-medium text-charcoal">
                      {faq.question}
                    </span>
                    <span className="accordion-icon text-xl text-stone font-light transition-transform duration-300 shrink-0">
                      +
                    </span>
                  </button>
                  <div className="accordion-content">
                    <p className="pb-5 text-sm text-stone leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
