import React from 'react';
import { Ruler, Truck } from 'lucide-react';
import { DELIVERY_ZONES, PRODUCTS } from '../data/products';
import { formatLKR } from '../utils/format';
import { ProductCard } from './ProductCard';

export function CollectionSection({
  productSelections,
  onSelectSize,
  onChangeQty,
  onOrderSingle,
  onAddToCart,
  onOpenSizeGuide,
}) {
  return (
    <section id="collection" className="py-20 sm:py-24 bg-linen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold mb-2.5">
              The Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal tracking-tight">
              Choose Your 108-Bead Mala
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="text-sm text-stone max-w-sm md:text-right leading-relaxed">
              Add 2–3 malas to your Order Bag to combine delivery, or order a single strand on
              WhatsApp in one tap.
            </p>
            <button
              type="button"
              onClick={() => onOpenSizeGuide('8mm')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage bg-sand hover:bg-sand-dark border border-hairline px-4 py-2 rounded-full btn-tactile"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>8mm vs 10mm Size Guide</span>
            </button>
          </div>
        </div>

        {/* Delivery fee & time notes by area */}
        <div className="mb-10 rounded-2xl bg-sand/55 border border-hairline px-4 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone">
          <span className="inline-flex items-center gap-2 font-semibold text-charcoal">
            <Truck className="w-4 h-4 text-sage shrink-0" strokeWidth={1.7} />
            Delivery Rates:
          </span>
          {DELIVERY_ZONES.map((zone) => (
            <span key={zone.id} className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <strong className="text-charcoal font-medium">{zone.label}:</strong>{' '}
              {formatLKR(zone.fee)} ({zone.eta})
            </span>
          ))}
          <span className="hidden lg:inline text-hairline">|</span>
          <span className="text-[11px] text-stone">
            Free linen pouch with every mala · COD &amp; Bank Transfer
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selection={productSelections[product.id]}
              onSelectSize={onSelectSize}
              onChangeQty={onChangeQty}
              onOrderSingle={onOrderSingle}
              onAddToCart={onAddToCart}
              onOpenSizeGuide={onOpenSizeGuide}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
