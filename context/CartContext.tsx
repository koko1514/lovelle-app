import React, { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: number;
  title: string;
  price: string;
  variant: string;
  image: any;
  quantity: number;
  selected: boolean;
  scale: number;
}

interface CartContextType {
  cartItems: CartItem[];
  updateQuantity: (id: number, delta: number) => void;
  toggleSelect: (id: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  total: number;
}

const initialCartItems: CartItem[] = [
  {
    id: 1,
    title: "Black Flower Velvet",
    price: "$700",
    variant: "M / Black",
    image: require("../assets/images/black-flower-velvet.png"),
    quantity: 1,
    selected: false,
    scale: 1.5,
  },
  {
    id: 2,
    title: "Soft Peach Roselle",
    price: "$550",
    variant: "M / Pink",
    image: require("../assets/images/soft-peach-roselle.png"),
    quantity: 1,
    selected: false,
    scale: 1.5,
  },
];

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const toggleSelect = (id: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const total = cartItems
    .filter((item) => item.selected)
    .reduce((acc, item) => {
      const price = parseInt(item.price.replace("$", ""));
      return acc + price * item.quantity;
    }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        updateQuantity,
        toggleSelect,
        removeItem,
        clearCart,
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
