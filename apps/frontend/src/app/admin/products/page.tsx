"use client";

import React, { useEffect, useState } from "react";
import {
    Package,
    Search,
    Filter,
    MoreVertical,
    Trash2,
    ExternalLink,
    Tag,
    Store
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function AdminProducts() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get("/admin/products");
            setProducts(response.data.data);
        } catch (error) {
            toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("This will permanently remove the product. Continue?")) return;
        try {
            await apiClient.delete(`/admin/products/${id}`);
            toast.success("Product removed from platform");
            fetchProducts();
        } catch (error) {
            toast.error("Removal failed");
        }
    };

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.seller.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold font-display">Inventory Oversight</h2>
                <p className="text-zinc-500">View and manage all products across all sellers</p>
            </div>

            <div className="flex justify-between items-center bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                <div className="relative w-96">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search by name or seller..."
                        className="w-full bg-zinc-950/50 border border-zinc-700/50 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all font-medium"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all text-sm font-medium flex items-center gap-2">
                        <Filter size={16} /> Filter By Category
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [...Array(6)].map((_, i) => <div key={i} className="h-64 bg-zinc-900 rounded-2xl animate-pulse"></div>)
                ) : filtered.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-zinc-500 font-medium">No products match your criteria.</div>
                ) : (
                    filtered.map((product) => (
                        <div key={product.id} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl group overflow-hidden hover:border-zinc-700 transition-all relative">
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                <button
                                    onClick={() => handleDelete(product.id)}
                                    className="p-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div className="p-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
                                        <Package size={24} className="text-zinc-500" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg group-hover:text-purple-400 transition-colors line-clamp-1">{product.name}</h3>
                                        <p className="text-xs text-zinc-500 flex items-center gap-1 mt-1">
                                            <Store size={12} /> {product.seller.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-800/50 my-2">
                                    <div>
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Revenue</p>
                                        <p className="text-sm font-bold text-emerald-400">${Number(product.price * (product._count.purchases || 0)).toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Sales</p>
                                        <p className="text-sm font-bold text-zinc-100">{product._count.purchases || 0}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex gap-2">
                                        <span className="text-[10px] font-bold px-2 py-1 bg-zinc-800 text-zinc-400 rounded-md border border-zinc-700">
                                            {product.productCommissionRate ? `${(Number(product.productCommissionRate) * 100).toFixed(0)}% Rate` : "Default Rate"}
                                        </span>
                                    </div>
                                    <button className="text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1">
                                        Details <ExternalLink size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
