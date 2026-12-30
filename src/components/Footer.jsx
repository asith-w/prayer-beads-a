import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-sand/50 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-stone">
        <div className="flex items-center gap-2">
          <img
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width="24"
            height="24"
            aria-hidden="true"
            className="w-6 h-6 rounded-full"
          />
          <span className="font-serif text-lg font-semibold text-charcoal">Prayer Beads</span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-stone">Sri Lanka</span>
        </div>
        <p>Islandwide Delivery · Sri Lanka</p>
        <p>© {new Date().getFullYear()} Prayer Beads Sri Lanka</p>
      </div>
    </footer>
  );
}
