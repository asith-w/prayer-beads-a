import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const HERO_TRIO_IDS = [
  { id: 'clear-quartz', shortLabel: 'Clear Quartz', offset: '' },
  { id: 'amethyst', shortLabel: 'Amethyst', offset: '-mt-3' },
  { id: 'tigers-eye', shortLabel: 'Tiger’s Eye', offset: '' },
];

export function Hero() {
  const [selectedId, setSelectedId] = useState('amethyst');
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];

  return (
    <section className="relative bg-linen-texture border-b border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Refined Editorial Typography & CTAs */}
        <div className="lg:col-span-6 space-y-7 max-w-xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-soft border border-gold/25">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8E6F36] uppercase">
              108-Bead Malas · Hand-Selected
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[64px] font-semibold text-charcoal leading-[1.03] tracking-tight">
            Authentic Natural <span className="italic font-normal text-sage">Crystal</span> Prayer
            Beads
          </h1>

          <p className="text-base sm:text-lg text-stone leading-relaxed font-normal">
            Ethically sourced natural stone malas for daily meditation, mindfulness, and serene
            temple offerings across Sri Lanka.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-linen text-sm font-medium px-7 py-3.5 rounded-full shadow-soft transition-all active:scale-[0.98]"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#bulk"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-sand text-charcoal border border-hairline hover:border-charcoal/30 text-sm font-medium px-6 py-3.5 rounded-full transition-all"
            >
              <span>Bulk &amp; Temple Orders</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-stone">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sage" />
              8mm · <strong className="text-charcoal font-semibold">LKR 1,750</strong>
            </span>
            <span className="text-hairline">|</span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              10mm · <strong className="text-charcoal font-semibold">LKR 2,750</strong>
            </span>
          </div>
        </div>

        {/* Right Column: Tall Editorial Showcase Card with Interactive Product Photos */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl bg-sand border border-hairline p-6 sm:p-8 shadow-soft overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sage/10 blur-3xl" />

            <div className="relative z-10 flex items-center justify-between mb-6 text-xs text-stone">
              <span className="uppercase tracking-[0.16em] font-medium">Signature Trio</span>
              <span className="inline-flex items-center gap-1.5 bg-linen/80 border border-hairline px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
                Tap a mala to inspect
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-4 items-center justify-items-center py-2">
              {HERO_TRIO_IDS.map(({ id, shortLabel, offset }) => {
                const product = PRODUCTS.find((p) => p.id === id);
                if (!product) return null;
                const isSelected = selectedId === id;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`group relative w-full flex flex-col items-center p-2 rounded-2xl transition-all hover:bg-linen/70 focus:outline-none ${offset} ${
                      isSelected ? 'bg-linen/80 ring-1 ring-gold/50 shadow-sm' : ''
                    }`}
                  >
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-sand-dark border border-hairline/70">
                      <img
                        src={product.imageSrc}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="mt-3 text-[11px] sm:text-xs font-semibold text-charcoal group-hover:text-sage transition-colors">
                      {shortLabel}
                    </span>
                    <span className="text-[10px] text-stone hidden sm:block">
                      {product.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Selected Hotspot Info Bar */}
            <div className="relative z-10 mt-6 rounded-2xl bg-linen/95 backdrop-blur-sm border border-hairline px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-3.5 h-3.5 rounded-full border border-white shadow-sm shrink-0"
                  style={{ backgroundColor: selectedProduct.swatch }}
                />
                <div>
                  <p className="text-sm font-semibold text-charcoal">{selectedProduct.name}</p>
                  <p className="text-xs text-stone">{selectedProduct.description}</p>
                </div>
              </div>
              <a
                href={`#card-${selectedProduct.id}`}
                className="text-xs font-semibold text-sage hover:text-charcoal inline-flex items-center gap-1 transition-colors"
              >
                Select <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
