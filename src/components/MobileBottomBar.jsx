import React from 'react';
import { Ruler, ShoppingBag } from 'lucide-react';
import { formatLKR } from '../utils/format';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MobileBottomBar({ cartCount, cartSubtotal, onOpenCart, onOpenSizeGuide, onQuickWhatsApp }) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-linen/95 backdrop-blur-md border-t border-hairline shadow-[0_-8px_24px_-12px_rgba(31,36,33,0.14)] px-4 pt-2.5 pb-safe"
      aria-label="Quick order bar"
    >
      {cartCount > 0 ? (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2.5 text-left min-w-0 btn-tactile"
          >
            <div className="relative w-10 h-10 rounded-full bg-sand border border-hairline flex items-center justify-center text-sage shrink-0">
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              <span
                key={cartCount}
                className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-white text-[10px] font-bold inline-flex items-center justify-center animate-badge-pop"
              >
                {cartCount}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-stone leading-tight">
                {cartCount} {cartCount === 1 ? 'mala' : 'malas'} in bag
              </p>
              <p className="text-sm font-semibold text-charcoal leading-tight truncate">
                {formatLKR(cartSubtotal)}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold px-4 py-3 rounded-full shadow-sm shrink-0 btn-tactile"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>Order Bag</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex items-center justify-center gap-1.5 bg-sand hover:bg-sand-dark border border-hairline text-charcoal text-xs font-medium px-3.5 py-2.5 rounded-full shrink-0 btn-tactile"
            aria-label="Open Size Guide"
          >
            <Ruler className="w-3.5 h-3.5 text-sage" />
            <span>Size Guide</span>
          </button>

          <a
            href="#collection"
            className="flex-1 inline-flex items-center justify-center bg-sage hover:bg-sage-hover text-linen text-xs font-semibold px-4 py-2.5 rounded-full shadow-sm btn-tactile"
          >
            Choose Malas
          </a>

          <button
            type="button"
            onClick={onQuickWhatsApp}
            className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white flex items-center justify-center shadow-sm shrink-0 btn-tactile"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
          </button>
        </div>
      )}
    </div>
  );
}
