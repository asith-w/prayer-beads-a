import React, { useState } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import { PRICES } from '../data/products';
import { formatLKR } from '../utils/format';

const SIZE_SPECS = {
  '8mm': {
    id: '8mm',
    title: '8mm Everyday Mala',
    tag: 'Most Popular',
    tagClass: 'bg-sage/10 text-sage',
    price: PRICES['8mm'],
    beadRadiusPx: 14,
    length: '~86–90 cm (34–35 in)',
    wristFit: 'Wraps 4–5× comfortably around wrist',
    weight: 'Light & smooth (~65–80 g)',
    bestFor: 'Daily meditation, smaller hands, travel & pocket carry',
    summary: 'Compact, easy to slip on as a layered bracelet, and effortless for everyday chanting.',
  },
  '10mm': {
    id: '10mm',
    title: '10mm Classic Temple Mala',
    tag: 'Substantial Feel',
    tagClass: 'bg-gold-soft text-[#8E6F36]',
    price: PRICES['10mm'],
    beadRadiusPx: 17.5,
    length: '~108–112 cm (42–44 in)',
    wristFit: 'Drape necklace style (5–6× wrist wrap)',
    weight: 'Grounding & weighty (~115–135 g)',
    bestFor: 'Seated chanting, temple offerings & larger hands',
    summary: 'Distinct finger-to-bead spacing with a calming natural stone weight during practice.',
  },
};

export function SizeGuideModal({ isOpen, onClose, initialSize = '8mm' }) {
  const [focusSize, setFocusSize] = useState(initialSize);

  if (!isOpen) return null;

  const activeSpec = SIZE_SPECS[focusSize] || SIZE_SPECS['8mm'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-linen border border-hairline shadow-2xl p-6 sm:p-7 space-y-6 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-soft border border-gold/25 flex items-center justify-center text-[#8E6F36] shrink-0">
              <Ruler className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3
                id="size-guide-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal leading-tight"
              >
                8mm vs 10mm Size Guide
              </h3>
              <p className="text-xs text-stone mt-0.5">
                Quick wrist &amp; hand scale comparison for 108-bead malas
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-sand text-stone hover:text-charcoal transition-colors"
            aria-label="Close Size Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-sand border border-hairline">
          {['8mm', '10mm'].map((size) => {
            const active = focusSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setFocusSize(size)}
                className={`py-2 rounded-full text-xs font-semibold transition-all btn-tactile ${
                  active
                    ? 'bg-sage text-linen shadow-sm'
                    : 'text-stone hover:text-charcoal'
                }`}
              >
                {size} Bead · {formatLKR(SIZE_SPECS[size].price)}
              </button>
            );
          })}
        </div>

        {/* Visual Wrist & Hand Scale Comparison SVG */}
        <div className="rounded-2xl bg-sand/70 border border-hairline p-4 sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-medium text-stone mb-3">
            <span>Relative Scale (actual ratio 8 : 10)</span>
            <span className="text-charcoal font-semibold">108 Beads + Guru Bead</span>
          </div>

          <svg
            viewBox="0 0 420 155"
            className="w-full h-auto"
            role="img"
            aria-label="Side-by-side scale comparison of 8mm and 10mm mala beads next to a wrist silhouette"
          >
            {/* Subtle baseline ruler */}
            <line x1="24" y1="126" x2="396" y2="126" stroke="#D5CDBC" strokeWidth="1" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((tick) => {
              const x = 152 + tick * 12;
              const isMajor = tick % 2 === 0;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={isMajor ? 120 : 123}
                    x2={x}
                    y2="129"
                    stroke="#A8A194"
                    strokeWidth={isMajor ? 1.2 : 0.8}
                  />
                </g>
              );
            })}
            <text x="212" y="144" textAnchor="middle" fill="#5E655E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Ruler reference: 10mm bead is ~25% wider in diameter (≈ 56% more volume)
            </text>

            {/* Wrist / Hand silhouette on the left */}
            <g opacity="0.88">
              <path
                d="M40 120 C40 94, 48 68, 60 54 C64 49, 70 46, 72 52 L72 70 C76 42, 84 22, 92 22 C100 22, 101 44, 100 66 C105 38, 114 26, 121 28 C127 30, 125 56, 122 76 C126 62, 134 56, 138 62 C142 68, 132 96, 124 120 Z"
                fill="#EAE3D6"
                stroke="#C9BFA9"
                strokeWidth="1.2"
              />
              {/* 8mm wrist wrap band indicator */}
              <path
                d="M42 104 Q82 112 126 104"
                fill="none"
                stroke={focusSize === '8mm' ? '#3D4F41' : '#B89655'}
                strokeWidth={focusSize === '8mm' ? 7 : 9}
                strokeLinecap="round"
                strokeDasharray={focusSize === '8mm' ? '6 8' : '8 10'}
                opacity="0.78"
              />
              <text x="84" y="144" textAnchor="middle" fill="#5E655E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
                Avg. wrist (≈16 cm)
              </text>
            </g>

            {/* 8mm Bead Sample */}
            <g
              className="cursor-pointer"
              onClick={() => setFocusSize('8mm')}
              opacity={focusSize === '8mm' ? 1 : 0.62}
            >
              <circle cx="212" cy="64" r="22" fill="#3D4F41" />
              <circle cx="205" cy="56" r="6" fill="#FAF8F4" opacity="0.22" />
              {/* Diameter arrow */}
              <line x1="190" y1="96" x2="234" y2="96" stroke="#3D4F41" strokeWidth="1.2" />
              <line x1="190" y1="92" x2="190" y2="100" stroke="#3D4F41" strokeWidth="1.2" />
              <line x1="234" y1="92" x2="234" y2="100" stroke="#3D4F41" strokeWidth="1.2" />
              <text
                x="212"
                y="112"
                textAnchor="middle"
                fill="#1F2421"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                8mm
              </text>
              {focusSize === '8mm' && (
                <circle cx="212" cy="64" r="27" fill="none" stroke="#3D4F41" strokeWidth="1.5" strokeDasharray="3 3" />
              )}
            </g>

            {/* 10mm Bead Sample */}
            <g
              className="cursor-pointer"
              onClick={() => setFocusSize('10mm')}
              opacity={focusSize === '10mm' ? 1 : 0.62}
            >
              <circle cx="328" cy="64" r="27.5" fill="#B89655" />
              <circle cx="319" cy="54" r="7.5" fill="#FAF8F4" opacity="0.26" />
              {/* Diameter arrow */}
              <line x1="300.5" y1="98" x2="355.5" y2="98" stroke="#8E6F36" strokeWidth="1.2" />
              <line x1="300.5" y1="94" x2="300.5" y2="102" stroke="#8E6F36" strokeWidth="1.2" />
              <line x1="355.5" y1="94" x2="355.5" y2="102" stroke="#8E6F36" strokeWidth="1.2" />
              <text
                x="328"
                y="114"
                textAnchor="middle"
                fill="#1F2421"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                10mm
              </text>
              {focusSize === '10mm' && (
                <circle cx="328" cy="64" r="32.5" fill="none" stroke="#B89655" strokeWidth="1.5" strokeDasharray="3 3" />
              )}
            </g>
          </svg>
        </div>

        {/* Highlighted Spec Card */}
        <div className="rounded-2xl bg-linen border border-hairline p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-serif text-xl font-semibold text-charcoal">
                {activeSpec.title}
              </h4>
              <p className="text-xs text-stone">{activeSpec.summary}</p>
            </div>
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full ${activeSpec.tagClass}`}
            >
              {activeSpec.tag}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <div className="rounded-xl bg-sand/50 border border-hairline px-3 py-2.5">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone block">
                Full Strand Length
              </span>
              <span className="font-semibold text-charcoal mt-0.5 block">{activeSpec.length}</span>
            </div>
            <div className="rounded-xl bg-sand/50 border border-hairline px-3 py-2.5">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone block">
                Wrist Wrap Fit
              </span>
              <span className="font-semibold text-charcoal mt-0.5 block">{activeSpec.wristFit}</span>
            </div>
            <div className="rounded-xl bg-sand/50 border border-hairline px-3 py-2.5">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone block">
                Approx. Weight
              </span>
              <span className="font-semibold text-charcoal mt-0.5 block">{activeSpec.weight}</span>
            </div>
            <div className="rounded-xl bg-sand/50 border border-hairline px-3 py-2.5">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone block">
                Best For
              </span>
              <span className="font-semibold text-charcoal mt-0.5 block">{activeSpec.bestFor}</span>
            </div>
          </div>
        </div>

        {/* Tip & Close */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-[11px] text-stone flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-sage shrink-0" />
            Tip: First time buying a mala? <strong className="text-charcoal">8mm</strong> is the easiest daily fit.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="bg-sage hover:bg-sage-hover text-linen text-xs font-semibold px-6 py-2.5 rounded-full transition-colors btn-tactile shrink-0"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
