"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CarritoPage() {
  const {
    items,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<
    "Efectivo" | "Transferencia" | ""
  >("");

  const phoneNumber = "593999807060";

  const orderMessage = useMemo(() => {
    const itemsText = items
      .map(
        (item) =>
          `* ${item.name} | Cantidad: ${item.quantity} | Subtotal: $${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    const paymentText =
      paymentMethod === "Transferencia"
        ? "Deseo pagar mediante transferencia. Por favor envíeme los datos bancarios."
        : paymentMethod === "Efectivo"
        ? "Deseo pagar en efectivo. Por favor indíqueme cómo coordinar la entrega."
        : "Aún no he seleccionado método de pago.";

    return `Hola, deseo realizar una compra en MINIMARKET FJ.

Detalle del pedido:
${itemsText}

Total a pagar: $${subtotal.toFixed(2)}

Método de pago seleccionado:
* ${paymentMethod || "No seleccionado"}

${paymentText}`;
  }, [items, subtotal, paymentMethod]);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    orderMessage
  )}`;

  return (
    <main>
      <Navbar />

      <section className="container-custom py-16">
        <h1 className="mb-3 text-4xl font-black md:text-5xl">Tu carrito</h1>
        <p className="mb-10 text-zinc-400">
          Revisa tus productos antes de finalizar la compra.
        </p>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <h2 className="mb-3 text-2xl font-bold">Tu carrito está vacío</h2>
            <p className="mb-6 text-zinc-400">
              Agrega productos del catálogo para comenzar tu compra.
            </p>
            <Link
              href="/productos"
              className="rounded-full bg-[#d4af37] px-6 py-3 font-bold text-black"
            >
              Ir al catálogo
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:grid-cols-[140px_1fr]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-36 w-full rounded-2xl object-cover"
                  />

                  <div className="flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-sm text-zinc-400">{item.category}</p>
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="h-10 w-10 rounded-full border border-white/15 hover:bg-white/10"
                        >
                          -
                        </button>

                        <span className="min-w-8 text-center font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="h-10 w-10 rounded-full border border-white/15 hover:bg-white/10"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-zinc-400">
                          ${item.price.toFixed(2)} c/u
                        </p>
                        <p className="text-xl font-extrabold text-[#d4af37]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="rounded-full border border-red-500/30 px-6 py-3 text-red-400 hover:bg-red-500/10"
              >
                Vaciar carrito
              </button>
            </div>

            <aside className="h-fit rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="mb-6 text-2xl font-black">Resumen</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-zinc-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-zinc-300">
                  <span>Envío</span>
                  <span>$0.00</span>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xl font-extrabold">
                    <span>Total</span>
                    <span className="text-[#d4af37]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="mb-3 text-sm font-semibold text-zinc-300">
                    Selecciona tu método de pago
                  </p>

                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("Efectivo")}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${
                        paymentMethod === "Efectivo"
                          ? "border-[#d4af37] bg-[#d4af37]/10 text-white"
                          : "border-white/10 bg-black/20 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      Efectivo
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("Transferencia")}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${
                        paymentMethod === "Transferencia"
                          ? "border-[#d4af37] bg-[#d4af37]/10 text-white"
                          : "border-white/10 bg-black/20 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      Transferencia
                    </button>
                  </div>
                </div>

                <a
                href={paymentMethod ? whatsappUrl : "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                    if (!paymentMethod) {
                    e.preventDefault();
                    alert("Por favor selecciona un método de pago.");
                    return;
                    }

                    setTimeout(() => {
                    clearCart();
                    setPaymentMethod("");
                    }, 800);
                }}
                className={`mt-4 block w-full rounded-full px-6 py-4 text-center font-bold transition ${
                    paymentMethod
                    ? "bg-[#d4af37] text-black hover:scale-[1.01]"
                    : "cursor-not-allowed bg-zinc-600 text-zinc-300"
                }`}
                >
                Finalizar compra
                </a>

                <Link
                  href="/productos"
                  className="block text-center text-sm text-zinc-400 hover:text-white"
                >
                  Seguir comprando
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}