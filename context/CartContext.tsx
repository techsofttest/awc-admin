"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Product } from "@/types/catalogue";
import { useAuthContext } from "@/context/AuthContext";
import { API_BASE, ApiProduct, mapApiProduct } from "@/lib/api";

export type CartItem = {
  product: Product;
  quantity: number;
  selected: boolean;
};

type CartContextValue = {
  items: CartItem[];
  totalCount: number;
  selectedItems: CartItem[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleSelectItem: (productId: number) => void;
  toggleSelectAll: (selected: boolean) => void;
  clearCart: () => void;
};

type ApiCartRow = {
  product: ApiProduct;
  quantity: number;
  selected: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "kranemann_cart_v1";

function mapApiCart(rows: ApiCartRow[]): CartItem[] {
  return rows
    .filter((row) => row && row.product)
    .map((row) => ({
      product: mapApiProduct(row.product),
      quantity: row.quantity,
      selected: Boolean(row.selected),
    }));
}

function readGuestCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { token } = useAuthContext();
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prevTokenRef = useRef<string | null>(null);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  // Initial guest cart hydration (when not logged in)
  useEffect(() => {
    setItems(readGuestCart());
    setHydrated(true);
  }, []);

  // Persist guest cart to localStorage ONLY when logged out
  useEffect(() => {
    if (!hydrated || token) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
}, [items, hydrated, token]);

// Sync with DB on login / session restore, and clear on logout
useEffect(() => {
  if (!hydrated) return;

  const prevToken = prevTokenRef.current;
  prevTokenRef.current = token;

  if (!token) {
    // If user just logged out, clear in-memory & guest cart
    if (prevToken) {
      setItems([]);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    return;
  }

  let active = true;
  const guestItems = readGuestCart();

  const syncCart = async () => {
    try {
      if (guestItems.length > 0) {
        const res = await fetch(`${API_BASE}/api/v1/cart/merge`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: guestItems.map((i) => ({
              product_id: i.product.id,
              quantity: i.quantity,
              selected: i.selected,
            })),
          }),
        });
        if (res.ok) {
          const payload = await res.json();
          if (active && Array.isArray(payload?.data)) {
            setItems(mapApiCart(payload.data as ApiCartRow[]));
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {
              // ignore
            }
          }
          return;
        }
      }

      const res = await fetch(`${API_BASE}/api/v1/cart`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const payload = await res.json();
        if (active && Array.isArray(payload?.data)) {
          setItems(mapApiCart(payload.data as ApiCartRow[]));
        }
      }
    } catch {
      // Keep current items if network temporarily fails
    }
  };

  syncCart();

  return () => {
    active = false;
  };
}, [token, hydrated]);

const addToCart = (product: Product, quantity = 1) => {
  setItems((prev) => {
    const existing = prev.find((item) => item.product.id === product.id);
    if (existing) {
      return prev.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity, selected: true }
          : item
      );
    }
    return [...prev, { product, quantity, selected: true }];
  });

  if (token) {
    fetch(`${API_BASE}/api/v1/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id: product.id,
        quantity,
        selected: true,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (Array.isArray(payload?.data)) {
          setItems(mapApiCart(payload.data as ApiCartRow[]));
        }
      })
      .catch(() => { });
  }
};

const removeFromCart = (productId: number) => {
  setItems((prev) => prev.filter((item) => item.product.id !== productId));

  if (token) {
    fetch(`${API_BASE}/api/v1/cart/${productId}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    }).catch(() => { });
  }
};

const updateQuantity = (productId: number, quantity: number) => {
  if (quantity < 1) return;
  setItems((prev) =>
    prev.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    )
  );

  if (token) {
    fetch(`${API_BASE}/api/v1/cart/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity }),
    }).catch(() => { });
  }
};

const toggleSelectItem = (productId: number) => {
  const currentItem = items.find((item) => item.product.id === productId);
  const nextSelected = currentItem ? !currentItem.selected : true;

  setItems((prev) =>
    prev.map((item) =>
      item.product.id === productId
        ? { ...item, selected: !item.selected }
        : item
    )
  );

  if (token) {
    fetch(`${API_BASE}/api/v1/cart/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ selected: nextSelected }),
    }).catch(() => { });
  }
};

const toggleSelectAll = (selected: boolean) => {
  setItems((prev) => prev.map((item) => ({ ...item, selected })));

  if (token) {
    fetch(`${API_BASE}/api/v1/cart/select-all`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ selected }),
    }).catch(() => { });
  }
};

const clearCart = () => {
  setItems([]);

  if (token) {
    fetch(`${API_BASE}/api/v1/cart`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    }).catch(() => { });
  }
};

const totalCount = useMemo(
  () => items.reduce((sum, item) => sum + item.quantity, 0),
  [items]
);

const selectedItems = useMemo(
  () => items.filter((item) => item.selected),
  [items]
);

return (
  <CartContext.Provider
    value={{
      items,
      totalCount,
      selectedItems,
      drawerOpen,
      openDrawer,
      closeDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleSelectItem,
      toggleSelectAll,
      clearCart,
    }}
  >
    {children}
  </CartContext.Provider>
);
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useAuthContext must be used within a CartProvider");
  }
  return ctx;
}
