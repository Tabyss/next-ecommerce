"use client";
import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

export default function AdminDashboard() {
    const [refresh, setRefresh] = useState(false);
    const [formDisplay, setFormDisplay] = useState<"add" | "edit" | "">("");
    const handleRefresh = () => setRefresh(!refresh);

    console.log(formDisplay)
    return (
        <div className="p-8 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            {formDisplay != "" ? <ProductForm onSuccess={() => {
                handleRefresh
                setFormDisplay("")
            }} /> :
                <button
                    className="px-4 py-2 mb-2 rounded text-white bg-indigo-600 hover:bg-indigo-700"
                    onClick={() => setFormDisplay("add")}
                >
                    Add Product
                </button>
            }
            <ProductTable setFormDisplay={setFormDisplay} key={refresh.toString()} />
        </div>
    );
}
