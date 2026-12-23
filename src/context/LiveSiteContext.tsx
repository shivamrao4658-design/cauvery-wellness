import { createContext, useContext, useState, type ReactNode } from "react";
import { siteData as staticSiteData } from "../data/siteData";
import { useLiveSiteData } from "../hooks/useLiveSiteData";
import type {
  LiveCategory,
  LiveMergedSiteData,
  LiveProduct,
  LiveSettings,
  LiveSitePayload,
} from "../lib/liveSiteSync";

export interface CartEntry {
  product: LiveProduct;
  quantity: number;
}

interface LiveSiteContextValue {
  siteData: LiveMergedSiteData;
  live: LiveSitePayload | null;
  products: LiveProduct[];
  categories: LiveCategory[];
  settings: LiveSettings | null;
  isLive: boolean;
  loading: boolean;
  refresh: () => Promise<void>;
  cart: CartEntry[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: LiveProduct) => void;
  updateCartQty: (productId: number, qty: number) => void;
  clearCart: () => void;
}

const LiveSiteContext = createContext<LiveSiteContextValue | null>(null);

export function LiveSiteProvider({ children }: { children: ReactNode }) {
  const { data, live, products, categories, settings, isLive, loading, refresh } =
    useLiveSiteData(staticSiteData);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product: LiveProduct) => {
    if (!product.available || settings?.pauseOrders) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id
            ? { ...c, quantity: Math.min(product.stock_qty, c.quantity + 1) }
            : c,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (productId: number, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((c) => c.product.id !== productId)
        : prev.map((c) => (c.product.id === productId ? { ...c, quantity: qty } : c)),
    );
  };

  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <LiveSiteContext.Provider
      value={{
        siteData: data,
        live,
        products,
        categories,
        settings,
        isLive,
        loading,
        refresh,
        cart,
        cartCount,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        clearCart,
      }}
    >
      {children}
    </LiveSiteContext.Provider>
  );
}

export function useLiveSite(): LiveSiteContextValue {
  const ctx = useContext(LiveSiteContext);
  if (!ctx) throw new Error("useLiveSite must be used inside <LiveSiteProvider>");
  return ctx;
}
