export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/60">
      <div className="container-custom grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-extrabold">
            MINIMARKET <span className="gold-text">FJ</span>
          </h3>
          <p className="mt-3 text-zinc-400">
            Licorería online moderna, elegante y diseñada para una experiencia
            de compra rápida y segura.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Enlaces</h4>
          <div className="space-y-2 text-zinc-400">
            <p>Inicio</p>
            <p>Productos</p>
            <p>Promociones</p>
            <p>Contacto</p>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-bold">Atención</h4>
          <div className="space-y-2 text-zinc-400">
            <p>Lunes a domingo</p>
            <p>Entrega rápida</p>
            <p>Pagos seguros</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-zinc-500">
        © 2026 MINIMARKET FJ. Todos los derechos reservados.
      </div>
    </footer>
  );
}