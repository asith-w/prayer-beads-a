import React from 'react';
import { X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/products';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppPreviewModal({ message, onClose, onCopy }) {
  if (!message) return null;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-linen border border-hairline shadow-2xl p-6 space-y-4 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#25D366]/15 text-[#1DA851] flex items-center justify-center">
              <WhatsAppIcon />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-charcoal">
              WhatsApp Order Preview
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-sand text-stone"
            aria-label="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-stone">
          Review your pre-filled message below before opening WhatsApp:
        </p>

        <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm bg-sand border border-hairline rounded-2xl p-4 text-charcoal leading-relaxed">
          {message}
        </pre>

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={() => onCopy(message)}
            className="flex-1 bg-transparent border border-hairline hover:bg-sand text-charcoal text-xs sm:text-sm font-medium py-3 rounded-full transition-colors"
          >
            Copy Text
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1FB858] text-white text-xs sm:text-sm font-medium py-3 rounded-full transition-colors"
          >
            Open WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}
