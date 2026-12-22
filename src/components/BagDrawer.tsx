import { useEffect, useRef } from 'react';
import {
  X,
  ShoppingBag,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  Truck,
} from 'lucide-react';
import type { CartItem, OrderReceipt } from '../types';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { ProductImage } from './ProductImage';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  lastReceipt: OrderReceipt | null;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
  onClearReceipt: () => void;
  onBrowseDrops: () => void;
}

export function BagDrawer({
  open,
  items,
  lastReceipt,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onClearReceipt,
  onBrowseDrops,
}: BagDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const baseTotal = items.reduce((sum, item) => sum + item.basePrice * item.qty, 0);
  const totalSavings = Math.max(0, Number((baseTotal - subtotal).toFixed(2)));
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="bag-drawer-title"
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md bg-light-surface text-light-on-surface border-l-2 border-light-on-surface p-0 overflow-hidden"
    >
      <div className="flex flex-col h-full p-gutter-lg gap-gutter-md">
        {/* Drawer Header */}
        <header className="flex items-center justify-between pb-gutter-md border-b-2 border-light-outline-variant shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <h2 id="bag-drawer-title" className="font-title text-title-lg text-light-on-surface">
              Your Bag
            </h2>
            <span className="font-label text-label-md px-2.5 py-0.5 rounded-full bg-accent text-on-accent border border-light-on-surface tabular-nums">
              {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border-2 border-light-on-surface hover:bg-accent transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        {/* Free Shipping Progress */}
        {!lastReceipt && items.length > 0 && (
          <div className="rounded-md bg-light-surface-container-low border-2 border-light-on-surface p-3 flex flex-col gap-2 shrink-0">
            <div className="flex items-center gap-2 text-light-on-surface">
              <Truck className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <p className="font-label text-label-sm uppercase">
                {remainingForFreeShip === 0
                  ? 'Free carbon-neutral shipping unlocked'
                  : `Add $${remainingForFreeShip.toFixed(2)} for free carbon-neutral shipping`}
              </p>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container-lowest border border-light-on-surface overflow-hidden">
              <div
                className="h-full rounded-full bg-accent border-r border-light-on-surface transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md pr-0.5">
          {lastReceipt ? (
            <div className="my-auto rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface neo-shadow p-gutter-lg flex flex-col gap-gutter-md text-center">
              <div className="w-12 h-12 rounded-full bg-accent border-2 border-light-on-surface mx-auto flex items-center justify-center neo-shadow-sm">
                <CheckCircle2 className="w-6 h-6 text-on-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-label-sm uppercase text-light-secondary">
                  Order Preview Confirmed
                </p>
                <h3 className="font-display text-headline-md text-light-on-surface mt-1">
                  #{lastReceipt.orderNumber}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  Preparing your plastic-neutral shipment. Free carbon-neutral delivery applied when eligible.
                </p>
              </div>
              <div className="border-y border-light-outline-variant py-3 flex flex-col gap-1.5 text-left">
                <div className="flex items-center justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">Items</span>
                  <span className="font-label text-label-md tabular-nums">
                    {lastReceipt.itemCount}
                  </span>
                </div>
                {lastReceipt.savings > 0 && (
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-light-secondary">Auto-Drop Savings</span>
                    <span className="font-label text-label-md text-light-secondary tabular-nums">
                      -${lastReceipt.savings.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between font-body text-body-md">
                  <span className="text-light-on-surface font-semibold">Subtotal</span>
                  <span className="font-title text-title-md text-light-primary tabular-nums">
                    ${lastReceipt.subtotal.toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClearReceipt();
                  onClose();
                  onBrowseDrops();
                }}
                className="w-full py-3 rounded-full bg-accent text-on-accent border-2 border-light-on-surface neo-shadow-sm font-body text-label-lg cursor-pointer hover:-translate-y-0.5 transition-transform duration-150"
              >
                Explore More Drops
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-gutter-xl my-auto text-center flex flex-col items-center gap-gutter-sm">
              <div className="w-14 h-14 rounded-full bg-light-surface-container-low border-2 border-light-on-surface flex items-center justify-center mb-1">
                <ShoppingBag className="w-7 h-7 text-light-on-surface-variant" aria-hidden="true" />
              </div>
              <p className="font-title text-title-md text-light-on-surface">Your bag is empty</p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Add your favorite BaradO plant-based drop to unlock your flavor lineup.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseDrops();
                }}
                className="mt-2 px-gutter-lg py-2.5 rounded-full bg-accent text-on-accent border-2 border-light-on-surface neo-shadow-sm font-body text-label-lg cursor-pointer hover:-translate-y-0.5 transition-transform duration-150"
              >
                Browse All Drops
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-gutter-md p-gutter-sm rounded-md bg-light-surface-container-lowest border-2 border-light-on-surface"
              >
                <div className="w-16 h-16 rounded-sm overflow-hidden border border-light-outline-variant shrink-0 bg-light-surface-container-low">
                  <ProductImage src={item.image} alt={item.name} label={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {item.name}
                  </p>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    {item.planLabel}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="font-label text-label-md text-light-primary tabular-nums">
                      ${(item.unitPrice * item.qty).toFixed(2)}
                    </p>
                    {item.plan === 'sub' && (
                      <span className="font-label text-label-sm text-light-on-surface-variant line-through tabular-nums">
                        ${(item.basePrice * item.qty).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-7 h-7 rounded-full bg-light-surface-container-low border border-light-on-surface flex items-center justify-center hover:bg-accent transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-label text-label-md w-5 text-center tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-7 h-7 rounded-full bg-light-surface-container-low border border-light-on-surface flex items-center justify-center hover:bg-accent transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {!lastReceipt && (
          <footer className="pt-gutter-md border-t-2 border-light-outline-variant flex flex-col gap-gutter-sm shrink-0">
            {totalSavings > 0 && (
              <div className="flex items-center justify-between text-light-secondary">
                <span className="font-label text-label-sm uppercase">Auto-Drop Savings (15%)</span>
                <span className="font-label text-label-md tabular-nums">
                  -${totalSavings.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">Subtotal</span>
              <span className="font-title text-title-lg text-light-primary tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={onCheckout}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary border-2 border-light-on-surface neo-shadow hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="font-body text-label-lg">Checkout Now</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </footer>
        )}
      </div>
    </dialog>
  );
}
