import React, { useEffect, useRef, useState } from 'react';
import { DELIVERY_ZONES, PRICES, PRODUCTS } from './data/products';
import {
  buildBulkQuoteMessage,
  buildCartOrderMessage,
  buildSingleOrderMessage,
} from './utils/format';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { CollectionSection } from './components/CollectionSection';
import { BulkOrdersSection } from './components/BulkOrdersSection';
import { CraftAndFaqSection } from './components/CraftAndFaqSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { BulkQuoteModal } from './components/BulkQuoteModal';
import { WhatsAppPreviewModal } from './components/WhatsAppPreviewModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Toast } from './components/Toast';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const CART_STORAGE_KEY = 'pbsl_order_bag_v1';
const ZONE_STORAGE_KEY = 'pbsl_delivery_zone_v1';

function createInitialSelections() {
  const state = {};
  PRODUCTS.forEach((p) => {
    state[p.id] = { size: p.size || '8mm', qty: 1 };
  });
  return state;
}

function loadSavedCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSavedZone() {
  try {
    const saved = window.localStorage.getItem(ZONE_STORAGE_KEY);
    if (saved && DELIVERY_ZONES.some((z) => z.id === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return DELIVERY_ZONES[0].id;
}

export default function App() {
  const [productSelections, setProductSelections] = useState(createInitialSelections);
  const [cart, setCart] = useState(loadSavedCart);
  const [deliveryZoneId, setDeliveryZoneId] = useState(loadSavedZone);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [sizeGuideState, setSizeGuideState] = useState({ open: false, size: '8mm' });
  const [waPreviewMessage, setWaPreviewMessage] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ZONE_STORAGE_KEY, deliveryZoneId);
    } catch {
      // ignore storage errors
    }
  }, [deliveryZoneId]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  const activeDeliveryZone =
    DELIVERY_ZONES.find((z) => z.id === deliveryZoneId) || DELIVERY_ZONES[0];

  const handleSelectSize = (id, size) => {
    setProductSelections((prev) => ({
      ...prev,
      [id]: { ...prev[id], size },
    }));
  };

  const handleChangeQty = (id, delta) => {
    setProductSelections((prev) => {
      const nextQty = prev[id].qty + delta;
      if (nextQty < 1 || nextQty > 50) return prev;
      return {
        ...prev,
        [id]: { ...prev[id], qty: nextQty },
      };
    });
  };

  const handleAddToCart = (id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    const sel = productSelections[id];
    if (!product || !sel) return;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === id && item.size === sel.size);
      if (existingIdx !== -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: Math.min(50, item.qty + sel.qty) } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          size: sel.size,
          unitPrice: product.sizePrices[sel.size] ?? PRICES[sel.size],
          qty: sel.qty,
          color: product.swatch,
        },
      ];
    });

    showToast(`Added ${sel.qty}× ${product.name} (${sel.size}) to Order Bag`);
  };

  const handleUpdateCartQty = (index, delta) => {
    setCart((prev) =>
      prev.reduce((acc, item, idx) => {
        if (idx !== index) {
          acc.push(item);
          return acc;
        }
        const nextQty = item.qty + delta;
        if (nextQty >= 1 && nextQty <= 50) {
          acc.push({ ...item, qty: nextQty });
        }
        return acc;
      }, [])
    );
  };

  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Order Bag cleared');
  };

  const handleOpenSizeGuide = (size = '8mm') => {
    setSizeGuideState({ open: true, size });
  };

  const handleOrderSingle = (id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    const sel = productSelections[id];
    if (!product || !sel) return;
    const total = (product.sizePrices[sel.size] ?? PRICES[sel.size]) * sel.qty;
    setWaPreviewMessage(
      buildSingleOrderMessage(product, sel.size, sel.qty, total, activeDeliveryZone)
    );
  };

  const handleSendCartToWhatsApp = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setWaPreviewMessage(buildCartOrderMessage(cart, activeDeliveryZone));
  };

  const handleQuickWhatsApp = () => {
    setWaPreviewMessage(
      'Ayubowan Prayer Beads Sri Lanka,\nI would like help choosing a natural crystal mala and confirming delivery details.'
    );
  };

  const handleBulkSubmit = ({ qty, size, note }) => {
    setIsBulkOpen(false);
    setWaPreviewMessage(buildBulkQuoteMessage(qty, size, note));
  };

  const handleCopyMessage = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast('Order message copied to clipboard');
    } catch {
      showToast('Could not copy message');
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  return (
    <div className="min-h-screen bg-linen text-charcoal overflow-x-hidden">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <TrustStrip />
        <CollectionSection
          productSelections={productSelections}
          onSelectSize={handleSelectSize}
          onChangeQty={handleChangeQty}
          onOrderSingle={handleOrderSingle}
          onAddToCart={handleAddToCart}
          onOpenSizeGuide={handleOpenSizeGuide}
        />
        <BulkOrdersSection onOpenBulkModal={() => setIsBulkOpen(true)} />
        <CraftAndFaqSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        deliveryZoneId={deliveryZoneId}
        onSelectDeliveryZone={setDeliveryZoneId}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onSendWhatsApp={handleSendCartToWhatsApp}
      />

      <SizeGuideModal
        key={sizeGuideState.size}
        isOpen={sizeGuideState.open}
        initialSize={sizeGuideState.size}
        onClose={() => setSizeGuideState((prev) => ({ ...prev, open: false }))}
      />

      <BulkQuoteModal
        isOpen={isBulkOpen}
        onClose={() => setIsBulkOpen(false)}
        onSubmit={handleBulkSubmit}
      />

      <WhatsAppPreviewModal
        message={waPreviewMessage}
        onClose={() => setWaPreviewMessage('')}
        onCopy={handleCopyMessage}
      />

      <MobileBottomBar
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSizeGuide={() => handleOpenSizeGuide('8mm')}
        onQuickWhatsApp={handleQuickWhatsApp}
      />

      <Toast message={toastMessage} />
      <FloatingWhatsApp />
    </div>
  );
}
