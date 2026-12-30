import React from 'react';

export function Toast({ message }) {
  return (
    <div
      className={`fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 ${
        message ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      aria-live="polite"
    >
      <div className="bg-charcoal text-linen text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-lg">
        {message}
      </div>
    </div>
  );
}
