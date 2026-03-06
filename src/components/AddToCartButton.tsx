"use client";

import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="rounded-full bg-[#d4af37] px-8 py-4 font-bold text-black transition hover:scale-105"
    >
      Agregar al carrito
    </button>
  );
}