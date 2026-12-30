import React from 'react';
import { WHATSAPP_NUMBER } from '../data/products';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const defaultMessage = encodeURIComponent(
    'Ayubowan! I would like to inquire about Prayer Beads Sri Lanka.'
  );

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden md:flex fixed bottom-5 right-5 z-40 w-13 h-13 p-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-float hover:scale-105 transition-all items-center justify-center btn-tactile"
    >
      <WhatsAppIcon className="w-6 h-6 fill-current" />
    </a>
  );
}
