import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-custom grid min-h-[78vh] items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <p className="mb-3 inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1 text-sm text-[#f3d57a]">
            Ofertas exclusivas • Entrega rápida • Calidad garantizada
          </p>

          <h1 className="mb-6 text-5xl font-black leading-tight md:text-6xl">
            La experiencia premium en bebidas está en{" "}
            <span className="gold-text">MINIMARKET FJ</span>
          </h1>

          <p className="mb-8 max-w-xl text-lg text-zinc-300">
            Descubre whiskies, vodkas, rones, tequilas, vinos y promociones
            irresistibles en una tienda online elegante, segura y pensada para
            comprar fácil.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/productos"
              className="rounded-full bg-[#d4af37] px-6 py-3 font-bold text-black transition hover:scale-105"
            >
              Ver catálogo
            </Link>

            <a
              href="#destacados"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              Promociones
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#d4af37]/20 via-[#7a1f2b]/20 to-transparent blur-3xl"></div>
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=1200&q=80"
              alt="Bebidas premium"
              className="h-[500px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}