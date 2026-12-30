import React, { useEffect, useState } from 'react';
import { Check, Ruler } from 'lucide-react';
import { formatLKR } from '../utils/format';

export function ProductCard({
  product,
  selection,
  onSelectSize,
  onChangeQty,
  onOrderSingle,
  onAddToCart,
  onOpenSizeGuide,
}) {
  const [justAdded, setJustAdded] = useState(false);
  const sizes = Object.keys(product.sizePrices);
  const unitPrice = product.sizePrices[selection.size];
  const total = unitPrice * selection.qty;

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [justAdded]);

  const handleAddClick = () => {
    onAddToCart(product.id);
    setJustAdded(true);
  };

  return (
    <div
      id={`card-${product.id}`}
      className="group flex flex-col rounded-3xl bg-linen border border-hairline overflow-hidden shadow-sm hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300 scroll-mt-24"
    >
      {/* Product Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-sand">
        <img
          src={product.imageSrc}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <span className="absolute top-3.5 left-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-linen/90 backdrop-blur-sm border border-hairline text-stone">
          {product.category}
        </span>
        <span
          className="absolute bottom-3.5 right-3.5 w-4 h-4 rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: product.swatch }}
          title={product.material}
        />
      </div>

      {/* Card Details & Controls */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-charcoal leading-tight">
            {product.name}
          </h3>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold mt-0.5">
            {product.material} · {product.beadCount} Beads
          </p>
          <p className="text-xs text-stone mt-2 leading-relaxed">{product.description}</p>
        </div>

        <div className="space-y-4">
          {/* Size Toggle Pills + Quick Size Guide Link */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-medium text-stone">Bead Size</span>
              <button
                type="button"
                onClick={() => onOpenSizeGuide(selection.size)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-sage hover:text-charcoal transition-colors"
              >
                <Ruler className="w-3 h-3" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {sizes.map((size) => {
                const active = selection.size === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSelectSize(product.id, size)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-semibold border btn-tactile ${
                      active
                        ? 'bg-sage text-linen border-sage'
                        : 'bg-sand/50 text-charcoal border-hairline hover:border-charcoal/30'
                    }`}
                  >
                    {size} · {product.sizePrices[size].toLocaleString('en-LK')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Stepper & Live Price */}
          <div className="flex items-center justify-between pt-1">
            <div className="inline-flex items-center rounded-full border border-hairline bg-sand/40">
              <button
                type="button"
                onClick={() => onChangeQty(product.id, -1)}
                className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-sand rounded-l-full font-medium transition-colors"
                aria-label={`Decrease quantity for ${product.name}`}
              >
                −
              </button>
              <span className="w-7 text-center text-xs font-semibold text-charcoal">
                {selection.qty}
              </span>
              <button
                type="button"
                onClick={() => onChangeQty(product.id, 1)}
                className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-sand rounded-r-full font-medium transition-colors"
                aria-label={`Increase quantity for ${product.name}`}
              >
                +
              </button>
            </div>
            <span className="font-serif text-xl font-semibold text-charcoal">
              {formatLKR(total)}
            </span>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={() => onOrderSingle(product.id)}
              className="w-full inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-hover text-linen text-xs font-semibold py-3 rounded-full btn-tactile"
            >
              <span>Order on WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleAddClick}
              className={`w-full inline-flex items-center justify-center gap-1.5 border text-xs font-medium py-2.5 rounded-full btn-tactile ${
                justAdded
                  ? 'bg-gold-soft border-gold/40 text-[#8E6F36]'
                  : 'bg-transparent hover:bg-sand text-charcoal border-hairline'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                  <span>Added to Order Bag</span>
                </>
              ) : (
                <span>+ Add to Order Bag</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
