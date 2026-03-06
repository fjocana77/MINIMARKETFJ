"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const categories = [
  "Todos",
  "Whisky",
  "Vodka",
  "Ron",
  "Tequila",
  "Vinos",
  "Cerveza",
  "Espumantes",
  "Licores premium",
];

export default function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (search.trim()) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "Todos") {
      filtered = filtered.filter((product) => product.category === category);
    }

    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [search, category, sort]);

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-4xl font-black md:text-5xl">Catálogo premium</h1>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Explora bebidas exclusivas, promociones destacadas y una experiencia
            de compra moderna pensada para enamorar al cliente.
          </p>
        </div>

        <div className="mb-10 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:grid-cols-3">
          <input
            type="text"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-zinc-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
          >
            <option value="default">Ordenar por</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
          </select>
        </div>

        <div className="mb-6 text-sm text-zinc-400">
          Se encontraron <span className="font-bold text-white">{filteredProducts.length}</span>{" "}
          productos.
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-zinc-400">
            No se encontraron productos con esos filtros.
          </div>
        )}
      </div>
    </section>
  );
}