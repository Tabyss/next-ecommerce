"use client";
import Link from "next/link";
import { useCartStore } from "@/store/cart.store";

export default function Navbar() {
  const { items } = useCartStore();
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 shadow-sm bg-white sticky top-0 z-10">
      <Link href="/" className="text-xl font-bold text-indigo-700">
        ShopZilla
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>
        <Link href="/cart" className="relative">
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
