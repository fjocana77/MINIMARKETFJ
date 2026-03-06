const categories = [
  "Whisky",
  "Vodka",
  "Ron",
  "Tequila",
  "Vinos",
  "Cerveza",
  "Espumantes",
  "Licores premium",
];

export default function CategorySection() {
  return (
    <section className="py-16">
      <div className="container-custom">
        <h2 className="section-title">Compra por categorías</h2>
        <p className="section-subtitle mb-8">
          Encuentra fácilmente tus bebidas favoritas con una navegación moderna
          e intuitiva.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center font-semibold transition hover:-translate-y-1 hover:border-[#d4af37]/50 hover:bg-white/10"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}