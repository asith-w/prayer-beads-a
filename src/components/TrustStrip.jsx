import React from 'react';
import { CircleDot, ShieldCheck, Truck } from 'lucide-react';

export function TrustStrip() {
  return (
    <section className="border-b border-hairline bg-linen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-hairline">
          {/* Pillar 1 */}
          <div className="flex items-start gap-4 md:pr-8">
            <div className="w-11 h-11 shrink-0 rounded-full bg-sand border border-hairline flex items-center justify-center text-sage">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal">Natural Stone Guarantee</h3>
              <p className="text-xs sm:text-sm text-stone mt-1 leading-relaxed">
                Hand-inspected bead weight, durable cord, and silk tassel finish.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="flex items-start gap-4 md:px-8">
            <div className="w-11 h-11 shrink-0 rounded-full bg-gold-soft border border-gold/25 flex items-center justify-center text-[#967538]">
              <CircleDot className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal">Mindful &amp; Temple Ready</h3>
              <p className="text-xs sm:text-sm text-stone mt-1 leading-relaxed">
                Arrives in a soft linen pouch, ideal for personal practice or gifting.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="flex items-start gap-4 md:pl-8">
            <div className="w-11 h-11 shrink-0 rounded-full bg-sand border border-hairline flex items-center justify-center text-sage">
              <Truck className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal">Colombo &amp; Islandwide Delivery</h3>
              <p className="text-xs sm:text-sm text-stone mt-1 leading-relaxed">
                Colombo: LKR 350 (1–2 days) · Islandwide: LKR 450 (2–4 days). COD or bank transfer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
