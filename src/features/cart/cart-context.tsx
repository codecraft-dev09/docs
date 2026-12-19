import { createContext, useContext, useState, type ReactNode } from "react";

import type { Product } from "@/features/products/types";

type CartContextValue = {
  items: Product[];
  add: (product: Product) => void;
  remove: (index: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  const value: CartContextValue = {
    items,
    add: (product) => setItems((current) => [...current, product]),
    remove: (index) =>
      setItems((current) =>
        current.filter((_, itemIndex) => itemIndex !== index),
      ),
    clear: () => setItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
