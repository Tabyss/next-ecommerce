"use client";

import { useCartStore } from "@/store/cart.store";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeFromCart, clearCart } = useCartStore();
  const router = useRouter();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0)
    return (
      <div className="p-10 text-center">
        <h2 className="text-lg font-semibold mb-4">Keranjang masih kosong</h2>
        <button
          onClick={() => router.push("/")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700"
        >
          Belanja Sekarang
        </button>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Keranjang Belanja</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b pb-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-500 text-sm">
                  Qty: {item.quantity} × Rp {item.price.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-600 text-sm"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-8 border-t pt-4">
        <h2 className="font-semibold text-lg">Total:</h2>
        <p className="font-bold text-indigo-600 text-xl">
          Rp {total.toLocaleString("id-ID")}
        </p>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={clearCart}
          className="text-sm text-gray-600 hover:text-gray-800"
        >
          Hapus Semua
        </button>
        <button
          onClick={() => router.push("/checkout")}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition-all"
        >
          Lanjut ke Checkout
        </button>
      </div>
    </div>
  );
}
