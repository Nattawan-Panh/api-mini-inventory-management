import { useMemo, useState } from "react";
import type { Product } from "../types";

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Wireless Mouse", price: 25, quantity: 8 },
    { id: 2, name: "Keyboard", price: 45, quantity: 5 },
    { id: 3, name: "USB-C Cable", price: 12, quantity: 0 },
  ]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(0, product.quantity + amount),
            }
          : product
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const totalProducts = products.length;

  const totalStockValue = useMemo(() => {
    return products.reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );
  }, [products]);

  const outOfStockCount = useMemo(() => {
    return products.filter((product) => product.quantity === 0).length;
  }, [products]);

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    totalProducts,
    totalStockValue,
    outOfStockCount,
  };
}