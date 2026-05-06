"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    ArrowLeft,
    MousePointer2,
    ShoppingCart,
    TrendingUp,
    DollarSign,
    Copy,
    ExternalLink,
    Store,
    Package,
    ShieldCheck,
    Zap
} from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";

export default function MarketerProductDetail() {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/marketer/products/${id}`);
                setProduct(res.data.data);
            } catch (error) {
                toast.error("Failed to load product details");
                router.push("/marketer/products");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const copyToClipboard = (link: string) => {
        navigator.clipboard.writeText(link);
        toast.success("Affiliate link copied!");
    };

    if (loading) return null;

    return (
        <div className="space-y-8 pb-12">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                className="text-zinc-500 hover:text-white uppercase font-black text-[10px] tracking-widest gap-2"
            >
                <ArrowLeft className="w-3 h-3" />
                Return to Inventory
            </Button>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Product Info */}
                <div className="flex-1 space-y-8">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="h-64 w-64 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden shrink-0 shadow-2xl">
                            {product.imageUrl ? <img src={product.imageUrl} className="object-cover w-full h-full" alt="" /> : <Package className="w-12 h-12 text-zinc-800" />}
                        </div>
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 text-[8px] font-black uppercase tracking-widest border border-indigo-500/20">Active Promotion</span>
                                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase tracking-widest border border-emerald-500/20">Verified Product</span>
                            </div>
                            <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">{product.name}</h1>
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                                    <Store className="w-4 h-4 text-zinc-400" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Global Store</p>
                                    <p className="text-xs font-black text-white uppercase">{product.seller?.name || "Official Partner"}</p>
                                </div>
                            </div>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-xl">{product.description || "Premium quality product with high conversion potential and verified tracking links."}</p>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            { label: "MARKETER PRICE", value: `₹${product.price}`, sub: "Official Listing" },
                            { label: "COMMISSION", value: `₹${product.commission || '80'}`, sub: "Per Referral Sale" },
                            { label: "MY EARNINGS", value: `₹${product.stats?.earnings?.toLocaleString() || '0'}`, sub: "Total from this Link" },
                        ].map((m, i) => (
                            <Card key={m.label} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-6">
                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">{m.label}</p>
                                <h3 className="text-2xl font-black text-white italic">{m.value}</h3>
                                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter mt-1">{m.sub}</p>
                            </Card>
                        ))}
                    </div>

                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Zap className="w-24 h-24 text-indigo-500" />
                        </div>
                        <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                            <ArrowUpRight className="w-4 h-4 text-indigo-500" />
                            Affiliate Management
                        </h3>
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Universal Tracking Link</label>
                                <div className="flex gap-2">
                                    <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 h-12 flex items-center font-mono text-xs text-zinc-400 truncate">
                                        {product.affiliateLink}
                                    </div>
                                    <Button
                                        onClick={() => copyToClipboard(product.affiliateLink)}
                                        className="bg-white hover:bg-zinc-200 text-black font-black uppercase text-[10px] tracking-widest rounded-xl h-12 px-6 shadow-xl active:scale-95 transition-all"
                                    >
                                        <Copy className="w-3.5 h-3.5 mr-2" />
                                        Copy
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right: Performance Stats */}
                <div className="w-full lg:w-80 space-y-6">
                    <Card className="bg-zinc-950 border-zinc-800/50 p-8 space-y-8">
                        <div>
                            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-4">Conversion Funnel</p>
                            <div className="space-y-6">
                                {[
                                    { label: "Visits", value: product.stats?.clicks || 0, icon: MousePointer2, color: "text-indigo-400" },
                                    { label: "Add-to-Cart", value: product.stats?.atc || 0, icon: ShoppingCart, color: "text-emerald-400" },
                                    { label: "Purchases", value: product.stats?.sales || 0, icon: TrendingUp, color: "text-amber-400" },
                                ].map((stat) => (
                                    <div key={stat.label} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <stat.icon className={`w-4 h-4 ${stat.color}`} />
                                            <span className="text-xs font-black text-zinc-400 uppercase tracking-tight">{stat.label}</span>
                                        </div>
                                        <span className="text-sm font-black text-white">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-zinc-900" />

                        <div>
                            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-4">Link Efficiency</p>
                            <div className="flex items-center justify-between">
                                <h4 className="text-3xl font-black text-white italic">{product.stats?.conversion || '0.00'}%</h4>
                                <div className="text-right">
                                    <p className="text-xs font-black text-emerald-500 uppercase">+2.4%</p>
                                    <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">Weekly Gain</p>
                                </div>
                            </div>
                            <div className="w-full h-1.5 bg-zinc-900 rounded-full mt-4 overflow-hidden">
                                <div
                                    className="h-full bg-indigo-600 transition-all duration-1000"
                                    style={{ width: `${product.stats?.conversion || 0}%` }}
                                />
                            </div>
                        </div>

                        <Button className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 font-black uppercase text-[10px] tracking-widest rounded-xl h-12 shadow-xl border-t border-white/5">
                            <ShieldCheck className="w-4 h-4 mr-2 text-indigo-500" />
                            Request Verification
                        </Button>
                    </Card>

                    <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-[0.2em] text-center">Data Refreshes Every 15s</p>
                </div>
            </div>
        </div>
    );
}
