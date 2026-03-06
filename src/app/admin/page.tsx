import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminPage() {
  return (
    <main>
      <Navbar />
      <section className="container-custom py-20">
        <h1 className="text-4xl font-black">Panel administrativo</h1>
        <p className="mt-4 text-zinc-400">
          Aquí estará el dashboard de control de productos, ventas y pedidos.
        </p>
      </section>
      <Footer />
    </main>
  );
}