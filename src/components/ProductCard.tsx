"use client";
import { useRouter } from "next/navigation";

export default function ProductCard({ product }: any) {
    const router = useRouter();
    return (
        <div
            onClick={() => router.push(`/product/${product.id}`)}
            className="border rounded-2xl p-4 shadow hover:shadow-lg cursor-pointer transition-all"
        >
            <img
                src={product.image}
                alt={product.name}
                className="rounded-lg w-full h-56 object-cover"
            />
            <h3 className="mt-3 font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-600 text-sm">{product.category}</p>
            <p className="mt-2 font-bold text-indigo-600">
                Rp {product.price.toLocaleString("id-ID")}
            </p>
        </div>
    );
}
