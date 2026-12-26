import React, { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  // One line per product, size and color, e.g. "1-M-Black"
  id: string;
  productId: number;
  title: string;
  price: string;
  variant: string;
  image: any;
  quantity: number;
  selected: boolean;
  scale: number;
}

export type NewCartItem = Omit<CartItem, "id" | "selected">;

interface CartContextType {
  cartItems: CartItem[];
  selectedItems: CartItem[];
  addItem: (item: NewCartItem) => void;
  updateQuantity: (id: string, delta: number) => void;
  toggleSelect: (id: string) => void;
  removeItem: (id: string) => void;
  removeItems: (ids: string[]) => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const getItemsTotal = (items: CartItem[]) =>
  items.reduce(
    (acc, item) => acc + Number(item.price.replace(/[$,]/g, "")) * item.quantity,
    0
  );

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addItem = (newItem: NewCartItem) => {
    const id = `${newItem.productId}-${newItem.variant}`;
    setCartItems((items) =>
      items.some((item) => item.id === id)
        ? items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: item.quantity + newItem.quantity,
                  selected: true,
                }
              : item
          )
        : [...items, { ...newItem, id, selected: true }]
    );
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const toggleSelect = (id: string) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const removeItems = (ids: string[]) => {
    setCartItems((items) => items.filter((item) => !ids.includes(item.id)));
  };

  const removeItem = (id: string) => removeItems([id]);

  const selectedItems = cartItems.filter((item) => item.selected);
  const total = getItemsTotal(selectedItems);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        selectedItems,
        addItem,
        updateQuantity,
        toggleSelect,
        removeItem,
        removeItems,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
