import { useState, useEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import type { ActiveView, CartItem, CatalogFilter, OrderReceipt, PlanType, Product } from './types';
import { PRODUCT_MAP, PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { ProductDetailView } from './components/ProductDetailView';
import { StorefrontView } from './components/StorefrontView';
import { BagDrawer } from './components/BagDrawer';
import { Footer } from './components/Footer';

const STORAGE_CART_KEY = 'barado_cart_v1';
const STORAGE_NEWSLETTER_KEY = 'barado_newsletter_v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('detail');
  const [selectedFlavorId, setSelectedFlavorId] = useState<string>(PRODUCTS[0].id);
  const [plan, setPlan] = useState<PlanType>('once');
  const [quantity, setQuantity] = useState<number>(1);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [bagOpen, setBagOpen] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });
  const [toast, setToast] = useState<string | null>(null);

  const selectedProduct = PRODUCT_MAP[selectedFlavorId] || PRODUCTS[0];
  const bagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (activeView === 'detail') {
      document.title = `${selectedProduct.name} — BaradO Product Detail`;
    } else {
      document.title = 'BaradO — Plant-Based Protein Drops';
    }
  }, [activeView, selectedProduct.name]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const addProductToCart = useCallback(
    (product: Product, chosenPlan: PlanType, qty: number, openDrawer: boolean) => {
      const unitPrice =
        chosenPlan === 'sub' ? Number((product.price * 0.85).toFixed(2)) : product.price;
      const planLabel = chosenPlan === 'sub' ? 'Auto-Drop (-15%)' : 'One-Time Drop';
      const key = `${product.id}-${chosenPlan}`;

      setLastReceipt(null);
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            plan: chosenPlan,
            planLabel,
            unitPrice,
            basePrice: product.price,
            qty,
          },
        ];
      });

      if (openDrawer) {
        setBagOpen(true);
      } else {
        showToast(`Added ${qty} × ${product.shortLabel} to your bag`);
      }
    },
    [showToast]
  );

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = Number(
      cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0).toFixed(2)
    );
    const baseTotal = cart.reduce((sum, item) => sum + item.basePrice * item.qty, 0);
    const savings = Math.max(0, Number((baseTotal - subtotal).toFixed(2)));
    const orderNumber = `BO-${Math.floor(1000 + Math.random() * 9000)}`;

    setLastReceipt({
      orderNumber,
      itemCount,
      subtotal,
      savings,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setCart([]);
  };

  const handleNavigateSection = (sectionId: string, filter?: CatalogFilter) => {
    if (filter) {
      setCatalogFilter(filter);
    }
    setActiveView('storefront');
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleNavigateHome = () => {
    setActiveView('storefront');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectProduct = (productId: string) => {
    setSelectedFlavorId(productId);
    setQuantity(1);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (email: string) => {
    setSubscribedEmail(email);
    try {
      localStorage.setItem(STORAGE_NEWSLETTER_KEY, email);
    } catch {
      // Ignore storage errors
    }
    showToast('Welcome to the Flavor Club!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        bagCount={bagCount}
        activeView={activeView}
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
        onOpenBag={() => {
          setLastReceipt(null);
          setBagOpen(true);
        }}
      />

      <main className="flex-1">
        {activeView === 'detail' ? (
          <ProductDetailView
            product={selectedProduct}
            plan={plan}
            quantity={quantity}
            onSelectFlavor={(id) => {
              setSelectedFlavorId(id);
              setQuantity(1);
            }}
            onSelectPlan={setPlan}
            onChangeQuantity={(delta) => setQuantity((prev) => Math.max(1, prev + delta))}
            onAddToBag={() => addProductToCart(selectedProduct, plan, quantity, true)}
            onBackToCatalog={() => handleNavigateSection('catalog', 'all')}
          />
        ) : (
          <StorefrontView
            filter={catalogFilter}
            onChangeFilter={setCatalogFilter}
            onInspectProduct={handleInspectProduct}
            onQuickAdd={(product) => addProductToCart(product, 'once', 1, false)}
          />
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        subscribedEmail={subscribedEmail}
        onSubscribe={handleSubscribe}
      />

      <BagDrawer
        open={bagOpen}
        items={cart}
        lastReceipt={lastReceipt}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        onClearReceipt={() => setLastReceipt(null)}
        onBrowseDrops={() => handleNavigateSection('catalog', 'all')}
      />

      {/* Lightweight Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-on-surface neo-shadow font-label text-label-md"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-on-accent">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
