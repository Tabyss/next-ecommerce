"use client";
import { useProductStore } from "@/store/product.store";
import { useState, useEffect } from "react";

interface Product {
    id?: number;
    name: string;
    category: string;
    description: string;
    price: number;
    image: string;
}

interface Props {
    onClose?: () => void;
    onSuccess: () => void;
}

export default function ProductForm({ onClose, onSuccess }: Props) {
    const { editingProduct, setProducts, setTotalPages, setLoading } = useProductStore();

    const [form, setForm] = useState<Product>({
        name: "",
        category: "",
        description: "",
        price: 0,
        image: "",
        ...editingProduct,
    });

    const isEdit = Boolean(editingProduct?.id);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const method = isEdit ? "PUT" : "POST";
        await fetch("/api/admin/products", {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        // fetch ulang data products dari API
        onSuccess()
        setLoading(true);
        const res = await fetch("/api/admin/products");
        const data = await res.json();
        setProducts(data.data);
        setTotalPages(data.totalPages);
        setLoading(false);

        setForm({ name: "", category: "", description: "", price: 0, image: "" });
        if (onClose) onClose();
    };

    // jika editData berubah, update form
    useEffect(() => {
        if (editingProduct) setForm(editingProduct);
    }, [editingProduct]);

    return (
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border p-2 rounded w-full"
                required
            />
            <input
                type="text"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="border p-2 rounded w-full"
                required
            />
            <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="border p-2 rounded w-full"
                required
            />
            <input
                type="text"
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="border p-2 rounded w-full"
                required
            />
            <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="border p-2 rounded w-full"
                required
            />
            <button
                type="submit"
                className={`px-4 py-2 rounded text-white ${isEdit ? "bg-yellow-600 hover:bg-yellow-700" : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
            >
                {isEdit ? "Update Product" : "Add Product"}
            </button>
            {isEdit && onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    className="ml-2 px-4 py-2 rounded border border-gray-400 hover:bg-gray-100"
                >
                    Cancel
                </button>
            )}
        </form>
    );
}
