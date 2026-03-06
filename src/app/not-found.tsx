import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
      <h1 className="mb-4 text-6xl font-black text-[#d4af37]">404</h1>
      <h2 className="mb-4 text-3xl font-bold">Producto no encontrado</h2>
      <p className="mb-8 max-w-md text-zinc-400">
        El producto que buscas no existe o fue removido del catálogo.
      </p>
      <Link
        href="/productos"
        className="rounded-full bg-[#d4af37] px-6 py-3 font-bold text-black"
      >
        Volver al catálogo
      </Link>
    </main>
  );
}