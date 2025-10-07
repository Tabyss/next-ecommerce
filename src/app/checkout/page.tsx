"use client";

import { useCartStore } from "@/store/cart.store";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleStripeCheckout = async () => {
    setLoading(true);

    const res = await fetch("/api/checkout/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      alert("Gagal membuat sesi checkout.");
      setLoading(false);
    }
  };

  if (items.length === 0)
    return (
      <div className="p-10 text-center">
        <h2 className="text-lg font-semibold mb-4">Keranjang kosong</h2>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Checkout Pembayaran</h1>

      <div className="border rounded-xl p-6 bg-white shadow-sm">
        <h3 className="font-semibold mb-4">Ringkasan Pesanan</h3>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center py-2 border-b last:border-none"
          >
            <span>
              {item.name} × {item.quantity}
            </span>
            <span className="font-medium">
              Rp {(item.price * item.quantity).toLocaleString("id-ID")}
            </span>
          </div>
        ))}

        <div className="flex justify-between mt-6 border-t pt-4">
          <h4 className="font-semibold">Total:</h4>
          <p className="text-xl font-bold text-indigo-600">
            Rp {total.toLocaleString("id-ID")}
          </p>
        </div>

        <button
          disabled={loading}
          onClick={handleStripeCheckout}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition-all disabled:opacity-60"
        >
          {loading ? "Memproses..." : "Bayar Sekarang"}
        </button>
      </div>
    </div>
  );
}
