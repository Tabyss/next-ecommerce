import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>
      <ProductGrid />
    </main>
  );
}
