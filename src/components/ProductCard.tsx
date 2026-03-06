"use client";

import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111] shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-bold text-black">
          {product.badge}
        </span>
      </div>

      <div className="p-5">
        <p className="mb-2 text-sm text-zinc-400">{product.category}</p>
        <h3 className="mb-2 line-clamp-2 text-lg font-bold">{product.name}</h3>
        <p className="mb-4 line-clamp-2 text-sm text-zinc-400">
          {product.description}
        </p>

        <div className="mb-4 flex items-center justify-between">
          <span className="text-2xl font-extrabold text-[#d4af37]">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-zinc-400">Stock: {product.stock}</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 rounded-full bg-[#d4af37] px-4 py-3 font-bold text-black transition hover:scale-[1.02]"
          >
            Agregar
          </button>

          <Link
            href={`/productos/${product.slug}`}
            className="rounded-full border border-white/15 px-4 py-3 transition hover:bg-white/10"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}