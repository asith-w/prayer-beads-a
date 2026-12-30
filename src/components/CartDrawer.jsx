import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { DELIVERY_ZONES } from '../data/products';
import { formatLKR } from '../utils/format';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CartDrawer({
  isOpen,
  cart,
  deliveryZoneId,
  onSelectDeliveryZone,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onSendWhatsApp,
}) {
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const uniqueStyles = new Set(cart.map((item) => item.id)).size;
  const activeZone = DELIVERY_ZONES.find((z) => z.id === deliveryZoneId) || DELIVERY_ZONES[0];
  const deliveryFee = cart.length > 0 ? activeZone.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-linen border-l border-hairline shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Order Bag"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-2xl font-semibold text-charcoal">Order Bag</h3>
              {totalCount > 0 && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gold-soft text-[#8E6F36]">
                  {totalCount} {totalCount === 1 ? 'mala' : 'malas'}
                </span>
              )}
            </div>
            <p className="text-xs text-stone mt-0.5">
              Combine multiple malas &amp; send one WhatsApp order
            </p>
          </div>
          <div className="flex items-center gap-1">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-[11px] font-medium text-stone hover:text-red-700 px-2.5 py-1.5 rounded-full hover:bg-sand transition-colors"
                aria-label="Clear Order Bag"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-sand text-stone hover:text-charcoal transition-colors"
              aria-label="Close Order Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-sand border border-hairline flex items-center justify-center text-stone mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                Your Order Bag is empty
              </p>
              <p className="text-xs text-stone mt-1.5 max-w-[250px] leading-relaxed">
                Add 2–3 different crystal malas to pay courier delivery only once and confirm in a
                single WhatsApp message.
              </p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-5 inline-flex items-center justify-center bg-sage hover:bg-sage-hover text-linen text-xs font-semibold px-5 py-2.5 rounded-full transition-colors btn-tactile"
              >
                Browse Collection
              </a>
            </div>
          ) : (
            <>
              {/* Helpful combined-delivery note */}
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-gold-soft/75 border border-gold/20 text-[11px] text-[#6F5628]">
                <Truck className="w-4 h-4 shrink-0 text-[#8E6F36]" strokeWidth={1.7} />
                <span>
                  {uniqueStyles >= 2
                    ? `Nice choice! ${uniqueStyles} styles combined — you pay delivery only once.`
                    : 'Tip: Add another mala style and pay courier delivery only once.'}
                </span>
              </div>

              {cart.map((item, idx) => {
                const lineTotal = item.unitPrice * item.qty;
                return (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="p-3.5 rounded-2xl bg-sand/50 border border-hairline space-y-3 animate-item-in"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-9 h-9 rounded-xl border border-white shadow-sm shrink-0 flex items-center justify-center"
                          style={{ backgroundColor: item.color }}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-charcoal leading-tight truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-stone mt-0.5">
                            {item.size} · {formatLKR(item.unitPrice)} each
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        className="p-1.5 rounded-full text-stone hover:text-red-700 hover:bg-linen transition-colors shrink-0"
                        aria-label={`Remove ${item.name} (${item.size})`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center rounded-full border border-hairline bg-linen">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, -1)}
                          className="w-8 h-7 flex items-center justify-center text-charcoal hover:bg-sand rounded-l-full transition-colors"
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-charcoal">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, 1)}
                          className="w-8 h-7 flex items-center justify-center text-charcoal hover:bg-sand rounded-r-full transition-colors"
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-charcoal">{formatLKR(lineTotal)}</p>
                    </div>
                  </div>
                );
              })}

              {/* Add more link */}
              <a
                href="#collection"
                onClick={onClose}
                className="block text-center text-xs font-medium text-sage hover:text-charcoal py-1.5 transition-colors"
              >
                + Add another mala from the collection
              </a>

              {/* Delivery Area Selector */}
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone">
                  Delivery Area
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const active = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => onSelectDeliveryZone(zone.id)}
                        className={`text-left p-2.5 rounded-xl border transition-all btn-tactile ${
                          active
                            ? 'bg-sage text-linen border-sage shadow-sm'
                            : 'bg-sand/50 text-charcoal border-hairline hover:border-charcoal/30'
                        }`}
                      >
                        <span className="block text-xs font-semibold">{zone.shortLabel}</span>
                        <span
                          className={`block text-[10px] mt-0.5 ${
                            active ? 'text-linen/85' : 'text-stone'
                          }`}
                        >
                          {formatLKR(zone.fee)} · {zone.eta}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-stone">{activeZone.note}</p>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-5 border-t border-hairline bg-sand/60 space-y-3.5">
          <div className="space-y-1.5 text-xs text-stone">
            <div className="flex items-center justify-between">
              <span>
                Malas Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})
              </span>
              <span className="text-charcoal font-medium">{formatLKR(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery ({activeZone.shortLabel})</span>
              <span className="text-charcoal font-medium">{formatLKR(deliveryFee)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-hairline">
            <span className="text-sm font-medium text-charcoal">Estimated Total</span>
            <span className="font-serif text-2xl font-semibold text-charcoal">
              {formatLKR(grandTotal)}
            </span>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={onSendWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] disabled:bg-sage disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-soft btn-tactile"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>Send Combined Order on WhatsApp</span>
          </button>
          <p className="text-[10px] text-center text-stone">
            No card needed · Cash on Delivery or Bank Transfer
          </p>
        </div>
      </aside>
    </>
  );
}
