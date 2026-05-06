"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Zap, ShoppingCart, CreditCard, ShieldCheck } from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";

export default function PublicProductPage() {
    const { id } = useParams();
    const searchParams = useSearchParams();
    const marketerId = searchParams.get("ref") || searchParams.get("aff_id") || searchParams.get("m");
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initTracking = async () => {
            try {
                // 1. Fetch Product
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);

                // 2. Track Visit if marketerId is present
                if (marketerId) {
                    await api.get(`/track/visit?product_id=${id}&marketer_id=${marketerId}`);
                    console.log("Visit tracked for marketer:", marketerId);
                }
            } catch (error) {
                console.error("Failed to initialize product page", error);
            } finally {
                setLoading(false);
            }
        };
        initTracking();
    }, [id, marketerId]);

    const handleAddToCart = async () => {
        try {
            await api.post("/track/add_to_cart", { product_id: id });
            toast.success("Added to cart!");
        } catch (error) {
            toast.error("Failed to track add to cart");
        }
    };

    const handlePurchase = async () => {
        try {
            const orderId = `TEST-${Math.floor(Math.random() * 1000000)}`;
            const res = await api.post("/track/purchase", {
                product_id: id,
                order_id: orderId,
                amount: product.price
            });
            toast.success(`Purchase Complete! Order ID: ${orderId}`);
            console.log("Purchase tracked:", res.data);
        } catch (error) {
            toast.error("Purchase simulation failed");
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
            <Zap className="w-8 h-8 text-purple-500 animate-pulse" />
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
            <p className="text-zinc-500 uppercase font-black tracking-widest">Product Not Found</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-zinc-950 text-white selection:bg-purple-500/30">
            <div className="max-w-4xl mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Image Area */}
                    <div className="aspect-square rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden shadow-2xl">
                        {product.imageUrl ? (
                            <img src={product.imageUrl} className="w-full h-full object-cover" alt="" />
                        ) : (
                            <Zap className="w-20 h-20 text-zinc-800" />
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="space-y-8 py-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest border border-purple-500/20">Official Listing</span>
                                <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest">ID: {id}</span>
                            </div>
                            <h1 className="text-5xl font-black tracking-tight uppercase italic">{product.name}</h1>
                            <p className="text-zinc-500 font-medium">{product.seller?.name || "Verified Store"}</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-4xl font-bold font-mono">₹{product.price.toLocaleString()}</h2>
                            <p className="text-zinc-400 text-sm leading-relaxed">{product.description || "Experience the next generation of performance tracking with this premium product."}</p>
                        </div>

                        <div className="flex flex-col gap-4 pt-4">
                            <Button
                                onClick={handleAddToCart}
                                id="add-to-cart-btn"
                                className="h-16 bg-zinc-900 hover:bg-zinc-800 text-white font-black uppercase tracking-widest rounded-2xl border border-zinc-800 shadow-xl"
                            >
                                <ShoppingCart className="w-5 h-5 mr-3" />
                                Add To Cart
                            </Button>
                            <Button
                                onClick={handlePurchase}
                                id="purchase-btn"
                                className="h-16 bg-white hover:bg-zinc-200 text-black font-black uppercase tracking-widest rounded-2xl shadow-2xl"
                            >
                                <CreditCard className="w-5 h-5 mr-3" />
                                Buy It Now
                            </Button>
                        </div>

                        <div className="pt-8 flex items-center gap-6 opacity-30">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Safe Checkout</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Instant Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
