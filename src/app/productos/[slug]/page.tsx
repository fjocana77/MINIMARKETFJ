import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";

type Props = {
  params: {
    slug: string;
  };
};

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((item) => item.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category && item.slug !== product.slug
  );

  return (
    <main>
      <Navbar />

      <section className="container-custom py-16">
        <div className="mb-8">
          <Link
            href="/productos"
            className="rounded-full border border-white/10 px-4 py-2 text-sm transition hover:bg-white/10"
          >
            ← Volver al catálogo
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4">
            <img
              src={product.image}
              alt={product.name}
              className="h-[520px] w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div>
            <span className="mb-4 inline-block rounded-full bg-[#d4af37] px-3 py-1 text-sm font-bold text-black">
              {product.badge}
            </span>

            <p className="mb-2 text-sm text-zinc-400">{product.category}</p>

            <h1 className="mb-4 text-4xl font-black md:text-5xl">
              {product.name}
            </h1>

            <p className="mb-6 text-lg text-zinc-300">{product.description}</p>

            <div className="mb-6 flex items-center gap-6">
              <span className="text-4xl font-extrabold text-[#d4af37]">
                ${product.price.toFixed(2)}
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300">
                Stock disponible: {product.stock}
              </span>
            </div>

            <div className="mb-8 space-y-3 text-zinc-300">
              <p>✔ Compra segura</p>
              <p>✔ Entrega rápida</p>
              <p>✔ Producto de alta calidad</p>
            </div>

            <div className="flex flex-wrap gap-4">
            <AddToCartButton product={product} />

            <button className="rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:bg-white/10">
                Comprar ahora
            </button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="mb-6 text-3xl font-black">Productos relacionados</h2>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-56 w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-zinc-400">{item.category}</p>
                  <h3 className="mt-2 text-lg font-bold">{item.name}</h3>
                  <p className="mt-2 font-extrabold text-[#d4af37]">
                    ${item.price.toFixed(2)}
                  </p>
                  <Link
                    href={`/productos/${item.slug}`}
                    className="mt-4 inline-block rounded-full border border-white/15 px-4 py-2 transition hover:bg-white/10"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}