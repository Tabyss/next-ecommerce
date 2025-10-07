import { create } from "zustand";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
}

interface ProductStore {
  products: Product[];
  loading: boolean;
  search: string;
  categoryFilter: string;
  currentPage: number;
  sortKey: "name" | "price";
  sortOrder: "asc" | "desc";
  totalPages: number;
  editingProduct: Product | null;

  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setSearch: (search: string) => void;
  setCategoryFilter: (category: string) => void;
  setCurrentPage: (page: number) => void;
  setSortKey: (key: "name" | "price") => void;
  setSortOrder: (order: "asc" | "desc") => void;
  setTotalPages: (pages: number) => void;
  setEditingProduct: (p: Product | null) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  loading: true,
  search: "",
  categoryFilter: "",
  currentPage: 1,
  sortKey: "name",
  sortOrder: "asc",
  totalPages: 1,
  editingProduct: null,

  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setSearch: (search) => set({ search, currentPage: 1 }),
  setCategoryFilter: (category) => set({ categoryFilter: category, currentPage: 1 }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setSortKey: (sortKey) => set({ sortKey }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
  setTotalPages: (totalPages) => set({ totalPages }),
  setEditingProduct: (p) => set({ editingProduct: p })
}));
