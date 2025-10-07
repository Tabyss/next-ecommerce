"use client";

import { useParams, useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart.store";
import { products } from "@/data/product";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCartStore();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-lg font-semibold">Produk tidak ditemukan</h2>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-lg"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    router.push("/cart");
  };

  return (
    <div className="max-w-4xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-2xl w-full object-cover shadow"
      />
      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-500 text-sm mt-2">{product.category}</p>
        <p className="text-2xl font-bold text-indigo-600 mt-4">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p className="mt-6 text-gray-700">{product.description}</p>

        <button
          onClick={handleAddToCart}
          className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition-all"
        >
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}

