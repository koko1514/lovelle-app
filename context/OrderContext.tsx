import React, { createContext, useContext, useState, ReactNode } from "react";
import { CartItem } from "./CartContext";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "Ongoing" | "History";
}

interface OrderContextType {
  orders: Order[];
  addOrder: (items: CartItem[], total: number) => void;
}

// Sample past order so the History tab has something to show
const initialOrders: Order[] = [
  {
    id: "ORD-98765",
    items: [
      {
        id: "13-M / Beige",
        productId: 13,
        title: "Beige Feathered Lace",
        variant: "M / Beige",
        price: "$650",
        quantity: 1,
        selected: true,
        image: require("../assets/images/beiged-feather-lace.png"),
        scale: 1.5,
      },
    ],
    total: 655,
    status: "History",
  },
];

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const addOrder = (items: CartItem[], total: number) => {
    setOrders((prev) => [
      { id: `ORD-${Date.now()}`, items, total, status: "Ongoing" },
      ...prev,
    ]);
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
};
