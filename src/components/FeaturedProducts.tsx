import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section id="destacados" className="py-16">
      <div className="container-custom">
        <h2 className="section-title">Productos destacados</h2>
        <p className="section-subtitle mb-8">
          Una selección premium para impulsar la compra y destacar tus mejores
          marcas.
        </p>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}