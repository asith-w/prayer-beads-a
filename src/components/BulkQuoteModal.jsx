import React, { useState } from 'react';
import { X } from 'lucide-react';

export function BulkQuoteModal({ isOpen, onClose, onSubmit }) {
  const [qty, setQty] = useState('10-24 Malas (10% off)');
  const [size, setSize] = useState('8mm');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ qty, size, note: note.trim() });
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-linen border border-hairline shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-gold">
              Wholesale &amp; Dana
            </p>
            <h3 className="font-serif text-3xl font-semibold text-charcoal mt-0.5">
              Request Bulk Quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-sand text-stone"
            aria-label="Close Bulk Quote Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="bulk-qty" className="block text-xs font-medium text-stone mb-1.5">
              Estimated Quantity
            </label>
            <select
              id="bulk-qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-full rounded-xl bg-sand/60 border border-hairline px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-sage"
            >
              <option value="10-24 Malas (10% off)">10 – 24 Malas (10% off)</option>
              <option value="25-49 Malas (18% off)">25 – 49 Malas (18% off)</option>
              <option value="50+ Malas (Custom Quote)">50+ Malas (Custom Quote)</option>
            </select>
          </div>
          <div>
            <label htmlFor="bulk-size" className="block text-xs font-medium text-stone mb-1.5">
              Preferred Bead Size
            </label>
            <select
              id="bulk-size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full rounded-xl bg-sand/60 border border-hairline px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-sage"
            >
              <option value="8mm">8mm Standard</option>
              <option value="10mm">10mm Large</option>
              <option value="Mixed (8mm & 10mm)">Mixed (8mm &amp; 10mm)</option>
            </select>
          </div>
          <div>
            <label htmlFor="bulk-note" className="block text-xs font-medium text-stone mb-1.5">
              Note (Temple, Event, or Location)
            </label>
            <textarea
              id="bulk-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Offering for Katina ceremony in Kandy..."
              className="w-full rounded-xl bg-sand/60 border border-hairline px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-sage"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sage hover:bg-sage-hover text-linen text-sm font-medium py-3 rounded-full transition-colors"
          >
            Preview WhatsApp Message
          </button>
        </form>
      </div>
    </div>
  );
}
