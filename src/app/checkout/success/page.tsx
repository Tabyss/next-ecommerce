"use client";

import { useRouter } from "next/navigation";

export default function CheckoutSuccess() {
  const router = useRouter();

  return (
    <div className="text-center p-10">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        🎉 Pesanan Berhasil Dibuat!
      </h1>
      <p className="text-gray-600 mb-6">
        Terima kasih telah berbelanja di <strong>ShopZilla</strong>.  
        Pesanan kamu sedang kami proses.
      </p>

      <button
        onClick={() => router.push("/")}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition-all"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
}
