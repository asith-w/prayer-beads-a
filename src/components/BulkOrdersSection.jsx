import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BULK_TIERS } from '../data/products';

export function BulkOrdersSection({ onOpenBulkModal }) {
  return (
    <section id="bulk" className="py-20 sm:py-24 bg-sand border-y border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-linen border border-hairline">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sage">
                Monasteries &amp; Retreats
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-[1.08]">
              Bulk &amp; Temple Orders
            </h2>
            <p className="text-sm sm:text-base text-stone leading-relaxed">
              Supplying meditation centers, alms-giving ceremonies (<em>Dana</em>), retreats, and
              spiritual boutiques across Sri Lanka with inspected 108-bead malas at tiered wholesale
              rates.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBulkModal}
                className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-linen text-sm font-medium px-7 py-3.5 rounded-full shadow-soft transition-all active:scale-[0.98]"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Tiered Pricing Table */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-linen border border-hairline overflow-hidden shadow-soft">
              <div className="px-6 py-4 bg-sand-dark/40 border-b border-hairline flex items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-stone">
                <span>Order Quantity</span>
                <span>Discount &amp; Perks</span>
              </div>

              <div className="divide-y divide-hairline">
                {BULK_TIERS.map((tier) => (
                  <div
                    key={tier.range}
                    className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-sand/40 transition-colors"
                  >
                    <div>
                      <p className="font-serif text-2xl font-semibold text-charcoal">{tier.range}</p>
                      <p className="text-xs text-stone">{tier.description}</p>
                    </div>
                    <div className="sm:text-right">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${tier.badgeClass}`}
                      >
                        {tier.badge}
                      </span>
                      <p className="text-xs text-stone mt-1">{tier.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
