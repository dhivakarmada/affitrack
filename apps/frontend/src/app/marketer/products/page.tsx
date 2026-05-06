"use client";

import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { MousePointer2, Copy, Package, Eye, TrendingUp, DollarSign, Store, AppWindow, ShoppingCart } from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";

export default function MarketerProducts() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await api.get("/marketer/products");
            setProducts(res.data.data);
        } catch (error) {
            toast.error("Failed to load your products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const copyToClipboard = (link: string) => {
        navigator.clipboard.writeText(link);
        toast.success("Affiliate link copied!");
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Inventory</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Products you are currently promoting</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Promotions</p>
                        <p className="text-xl font-black text-white italic">{products.length}</p>
                    </div>
                    <div className="h-12 w-px bg-zinc-800 mx-2 hidden md:block" />
                    <Button variant="outline" className="bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white rounded-xl uppercase font-black text-[10px] tracking-widest h-12 px-6">
                        <AppWindow className="w-4 h-4 mr-2" />
                        Explore More
                    </Button>
                </div>
            </div>

            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Product Details</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Base Price</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Clicks</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">ATC</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Sales</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Earnings</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Affiliate Toolset</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Package className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Active Links Found</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product) => (
                                <TableRow key={product.linkId} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-14 w-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden transition-all group-hover:scale-105 group-hover:border-indigo-500/50">
                                                {product.imageUrl ? <img src={product.imageUrl} className="object-cover w-full h-full" alt="" /> : <Package className="w-5 h-5 text-zinc-700" />}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-black text-sm text-white uppercase tracking-tight truncate">{product.name}</p>
                                                <div className="flex items-center gap-1.5 mt-0.5">
                                                    <Store className="w-3 h-3 text-zinc-600" />
                                                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter truncate max-w-[150px]">{product.seller?.name || "Official Partner"}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center font-black text-white text-sm">₹{product.price}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-zinc-100">{product.clicks || 0}</span>
                                            <Eye className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-emerald-400">{product.atc || 0}</span>
                                            <ShoppingCart className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-emerald-400">{product.sales || 0}</span>
                                            <TrendingUp className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-indigo-400">₹{product.earnings?.toLocaleString() || 0}</span>
                                            <DollarSign className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                        <div className="flex items-center justify-end gap-3">
                                            <div className="hidden lg:flex flex-col text-right mr-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-0.5">Tracking Link</p>
                                                <p className="text-[10px] font-mono text-zinc-500 truncate max-w-[200px]">{product.affiliateLink}</p>
                                            </div>
                                            <Button
                                                onClick={() => copyToClipboard(product.affiliateLink)}
                                                className="bg-white hover:bg-zinc-200 text-black font-black uppercase text-[10px] tracking-widest rounded-xl h-10 px-6 shadow-xl active:scale-95 transition-all"
                                            >
                                                <Copy className="w-3.5 h-3.5 mr-2" />
                                                Copy System Link
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </Card>
        </div>
    );
}
