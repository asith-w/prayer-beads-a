import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#collection', label: 'Collection' },
  { href: '#craft', label: 'Craft & Quality' },
  { href: '#bulk', label: 'Bulk Orders' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ cartCount, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-linen/90 backdrop-blur-md border-b border-hairline transition-all">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width="40"
            height="40"
            aria-hidden="true"
            className="w-10 h-10 rounded-full shadow-sm group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold tracking-tight text-charcoal">
              Prayer Beads
            </span>
            <span className="text-[10px] font-medium tracking-[0.26em] text-stone uppercase mt-0.5">
              Sri Lanka
            </span>
          </div>
        </a>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-charcoal transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action: Single Clean Order Bag Pill */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 bg-sage hover:bg-sage-hover text-linen text-sm font-medium px-4 sm:px-5 py-2.5 rounded-full shadow-sm btn-tactile"
            aria-label={`Open Order Bag (${cartCount} items)`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
            <span className="hidden sm:inline">Order Bag</span>
            <span className="sm:hidden">Bag</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="min-w-[20px] h-5 px-1.5 rounded-full bg-gold text-white text-[11px] font-semibold inline-flex items-center justify-center animate-badge-pop"
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-hairline text-charcoal hover:bg-sand transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-linen px-5 py-4 space-y-3 text-sm font-medium text-stone">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
