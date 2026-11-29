'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type CartItem = { productId: number; slug: string; name: string; image: string; price: number; size: string; qty: number; stock: number };
export type WishItem = { productId: number; slug: string; name: string; image: string; price: number };

type Ctx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  setQty: (productId: number, size: string, qty: number) => void;
  remove: (productId: number, size: string) => void;
  clear: () => void;
  drawer: boolean;
  setDrawer: (v: boolean) => void;
  wishlist: WishItem[];
  toggleWish: (w: WishItem) => void;
  inWish: (id: number) => boolean;
  toast: (msg: string) => void;
  ready: boolean;
};

const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error('useCart must be used inside CartProvider');
  return c;
};

const load = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
};
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishItem[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  useEffect(() => {
    setItems(load('aval_cart', []));
    setWishlist(load('aval_wish', []));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) save('aval_cart', items); }, [items, ready]);
  useEffect(() => { if (ready) save('aval_wish', wishlist); }, [wishlist, ready]);

  const toast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const add = useCallback((item: Omit<CartItem, 'qty'>, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.productId === item.productId && p.size === item.size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: Math.min(next[i].qty + qty, item.stock, 10) };
        return next;
      }
      return [...prev, { ...item, qty: Math.min(qty, item.stock, 10) }];
    });
    setDrawer(true);
  }, []);

  const setQty = useCallback((productId: number, size: string, qty: number) => {
    setItems((prev) => prev.map((p) => (p.productId === productId && p.size === size ? { ...p, qty: Math.max(1, Math.min(qty, p.stock || 10, 10)) } : p)));
  }, []);
  const remove = useCallback((productId: number, size: string) => setItems((prev) => prev.filter((p) => !(p.productId === productId && p.size === size))), []);
  const clear = useCallback(() => setItems([]), []);

  const toggleWish = useCallback((w: WishItem) => {
    const has = wishlist.some((p) => p.productId === w.productId);
    setWishlist((prev) => (has ? prev.filter((p) => p.productId !== w.productId) : [...prev.filter((p) => p.productId !== w.productId), w]));
    toast(has ? 'Removed from wishlist' : 'Saved to your wishlist');
  }, [wishlist, toast]);
  const inWish = useCallback((id: number) => wishlist.some((w) => w.productId === id), [wishlist]);

  const value = useMemo<Ctx>(() => ({
    items, count: items.reduce((s, i) => s + i.qty, 0), subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
    add, setQty, remove, clear, drawer, setDrawer, wishlist, toggleWish, inWish, toast, ready,
  }), [items, add, setQty, remove, clear, drawer, wishlist, toggleWish, inWish, toast, ready]);

  return (
    <CartCtx.Provider value={value}>
      {children}
      <div className="fixed bottom-5 left-1/2 z-[80] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} initial={{ y: 30, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 10, opacity: 0 }}
              className="rounded-full bg-ink px-5 py-3 text-sm text-cream shadow-xl">
              {t.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </CartCtx.Provider>
  );
}
