"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="container-custom flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-extrabold tracking-wide">
          <span className="text-white">MINIMARKET</span>{" "}
          <span className="gold-text">FJ</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Productos</Link>
          <Link href="/carrito" className="relative">
            Carrito
            {totalItems > 0 && (
              <span className="absolute -right-5 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d4af37] px-1 text-xs font-bold text-black">
                {totalItems}
              </span>
            )}
          </Link>
          <Link href="/admin">Admin</Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10 transition">
            Ingresar
          </button>
          <Link
            href="/carrito"
            className="rounded-full bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black hover:scale-105 transition"
          >
            Comprar
          </Link>
        </div>
      </div>
    </header>
  );
}