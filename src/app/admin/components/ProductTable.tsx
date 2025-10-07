"use client";
import { useEffect } from "react";
import { useProductStore } from "@/store/product.store";

export default function ProductTable({ setFormDisplay }: any) {
    const {
        products,
        loading,
        search,
        categoryFilter,
        currentPage,
        sortKey,
        sortOrder,
        totalPages,
        setProducts,
        setLoading,
        setSearch,
        setCategoryFilter,
        setCurrentPage,
        setSortKey,
        setSortOrder,
        setTotalPages,
        setEditingProduct
    } = useProductStore();

    const itemsPerPage = 5;

    const fetchProducts = async () => {
        setLoading(true);
        const params = new URLSearchParams({
            search,
            category: categoryFilter,
            sortKey,
            sortOrder,
            page: currentPage.toString(),
            limit: itemsPerPage.toString(),
        });
        const res = await fetch(`/api/admin/products?${params.toString()}`);
        const data = await res.json();
        setProducts(data.data);
        setTotalPages(data.totalPages);
        setLoading(false);
    };

    useEffect(() => { fetchProducts(); }, [search, categoryFilter, currentPage, sortKey, sortOrder]);

    const deleteProduct = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) return;
        await fetch(`/api/admin/products`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });
        fetchProducts();
    };

    const categories = Array.from(new Set(products.map((p) => p.category)));

    return (
        <div>
            {/* Search, Filter & Sorting */}
            <div className="flex flex-wrap gap-4 mb-4">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded flex-1"
                />
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="border p-2 rounded"
                >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <select
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value as "name" | "price")}
                    className="border p-2 rounded"
                >
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                </select>
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                    className="border p-2 rounded"
                >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>
            </div>

            {loading ? <p>Loading...</p> : (
                <>
                    <table className="min-w-full border rounded-lg overflow-hidden">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="px-4 py-2">ID</th>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Category</th>
                                <th className="px-4 py-2">Price</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr key={p.id} className="border-t">
                                    <td className="px-4 py-2">{p.id}</td>
                                    <td className="px-4 py-2">{p.name}</td>
                                    <td className="px-4 py-2">{p.category}</td>
                                    <td className="px-4 py-2">Rp {p.price.toLocaleString("id-ID")}</td>
                                    <td className="px-4 py-2 space-x-2">
                                        <button onClick={() => {
                                            setFormDisplay("edit")
                                            setEditingProduct(p)
                                        }}
                                            className="text-blue-600 hover:underline"
                                        >Edit</button>
                                        <button onClick={() => deleteProduct(p.id)} className="text-red-600 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex justify-center mt-4 gap-2">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Prev
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-gray-300" : ""}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
