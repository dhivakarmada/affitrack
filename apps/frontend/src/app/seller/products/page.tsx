"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Plus, Link2, Pencil, Trash2, Package, Eye, ShoppingCart, TrendingUp, DollarSign, AlertCircle } from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SellerProducts() {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [productToDelete, setProductToDelete] = useState<string | null>(null);
    
    const [products, setProducts] = useState<any[]>([]);
    const [marketers, setMarketers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [newProduct, setNewProduct] = useState({ name: "", price: 0, description: "", imageUrl: "", websiteUrl: "", commissionType: "none", commissionValue: 0 });
    const [selectedProductId, setSelectedProductId] = useState("");
    const [selectedMarketerId, setSelectedMarketerId] = useState("");
    const [generatedLink, setGeneratedLink] = useState("");

    const fetchData = async () => {
        try {
            const [prodRes, markRes] = await Promise.all([
                api.get("/seller/products"),
                api.get("/seller/marketers")
            ]);
            setProducts(prodRes.data.data);
            setMarketers(markRes.data.data);
        } catch (error) {
            toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreate = async () => {
        try {
            await api.post("/seller/products", { ...newProduct, price: Number(newProduct.price), commissionValue: Number(newProduct.commissionValue) });
            toast.success("Product created!");
            setIsCreateOpen(false);
            fetchData();
            setNewProduct({ name: "", price: 0, description: "", imageUrl: "", websiteUrl: "", commissionType: "none", commissionValue: 0 });
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to create product");
        }
    };

    const handleUpdate = async () => {
        try {
            await api.put(`/seller/products/${editingProduct.id}`, { 
                ...editingProduct, 
                price: Number(editingProduct.price), 
                commissionValue: Number(editingProduct.commissionValue) 
            });
            toast.success("Product updated!");
            setIsEditOpen(false);
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to update product");
        }
    };

    const confirmDelete = (id: string) => {
        setProductToDelete(id);
        setIsDeleteOpen(true);
    };

    const handleDelete = async () => {
        if (!productToDelete) return;
        try {
            await api.delete(`/seller/products/${productToDelete}`);
            toast.success("Product deleted");
            setIsDeleteOpen(false);
            setProductToDelete(null);
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to delete product");
        }
    };

    const handleGenerateLink = async () => {
        try {
            const res = await api.post("/seller/affiliate-link", {
                productId: selectedProductId,
                marketerId: selectedMarketerId
            });
            setGeneratedLink(res.data.data.fullLink);
            toast.success("Link generated!");
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to generate link");
        }
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Inventory</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage products and track performance</p>
                </div>

                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-white hover:bg-zinc-200 text-black font-black uppercase tracking-tighter rounded-xl px-6 py-6 h-auto shadow-xl">
                            <Plus className="w-5 h-5 mr-2" />
                            Add Product
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Create New Product</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-6">
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Product / Website Name</Label>
                                <Input
                                    placeholder="DFNKY WEBSITE"
                                    className="bg-zinc-900 border-zinc-800 h-12 font-bold uppercase tracking-tight text-white"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Website / Product Link</Label>
                                <Input
                                    placeholder="https://www.dfnky.in/"
                                    className="bg-zinc-900 border-zinc-800 h-12 text-white"
                                    value={newProduct.websiteUrl}
                                    onChange={(e) => setNewProduct({ ...newProduct, websiteUrl: e.target.value })}
                                />
                                <p className="text-[9px] text-zinc-600 font-medium">Enter the website or product page URL. Affiliate links will be generated with tracking params appended.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Price (₹) — Optional</Label>
                                    <Input
                                        type="number"
                                        placeholder="0"
                                        className="bg-zinc-900 border-zinc-800 h-12 font-black text-white"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Image URL</Label>
                                    <Input
                                        placeholder="https://..."
                                        className="bg-zinc-900 border-zinc-800 h-12 text-white"
                                        value={newProduct.imageUrl}
                                        onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Description</Label>
                                <Input
                                    placeholder="Product or website description..."
                                    className="bg-zinc-900 border-zinc-800 h-12 font-medium text-white"
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Commission (Optional)</Label>
                                <div className="flex gap-3">
                                    {["none", "percent", "flat"].map((ct) => (
                                        <button
                                            type="button"
                                            key={ct}
                                            onClick={() => setNewProduct({ ...newProduct, commissionType: ct, commissionValue: ct === "none" ? 0 : newProduct.commissionValue })}
                                            className={`flex-1 h-10 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${newProduct.commissionType === ct
                                                    ? "bg-indigo-600 text-white"
                                                    : "bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white"
                                                }`}
                                        >
                                            {ct === "none" ? "None" : ct === "percent" ? "%" : "₹ Flat"}
                                        </button>
                                    ))}
                                </div>
                                {newProduct.commissionType !== "none" && (
                                    <Input
                                        type="number"
                                        placeholder={newProduct.commissionType === "percent" ? "e.g. 10 (for 10%)" : "e.g. 20 (₹20 per sale)"}
                                        className="bg-zinc-900 border-zinc-800 h-12 font-black mt-2 text-white"
                                        value={newProduct.commissionValue}
                                        onChange={(e) => setNewProduct({ ...newProduct, commissionValue: Number(e.target.value) })}
                                    />
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleCreate} className="bg-indigo-600 hover:bg-indigo-500 w-full h-12 font-black uppercase tracking-widest text-xs">Initialize Product</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* EDIT DIALOG */}
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Edit Product</DialogTitle>
                    </DialogHeader>
                    {editingProduct && (
                        <div className="space-y-6 py-6">
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Product Name</Label>
                                <Input
                                    className="bg-zinc-900 border-zinc-800 h-12 font-bold uppercase text-white"
                                    value={editingProduct.name}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Website URL</Label>
                                <Input
                                    className="bg-zinc-900 border-zinc-800 h-12 text-white"
                                    value={editingProduct.websiteUrl}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, websiteUrl: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Price (₹)</Label>
                                    <Input
                                        type="number"
                                        className="bg-zinc-900 border-zinc-800 h-12 font-black text-white"
                                        value={editingProduct.price}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Commission Value</Label>
                                    <Input
                                        type="number"
                                        className="bg-zinc-900 border-zinc-800 h-12 font-black text-white"
                                        value={editingProduct.commissionValue}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, commissionValue: Number(e.target.value) })}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button onClick={handleUpdate} className="bg-white text-black hover:bg-zinc-200 w-full h-12 font-black uppercase tracking-widest text-xs">Update Product Details</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* DELETE CONFIRMATION DIALOG */}
            <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8 max-w-sm">
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="h-16 w-16 bg-rose-500/10 rounded-full flex items-center justify-center">
                            <Trash2 className="w-8 h-8 text-rose-500" />
                        </div>
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter text-rose-500">Confirm Deletion</DialogTitle>
                        </DialogHeader>
                        <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                            Are you sure you want to remove <span className="text-white font-bold">{products.find(p => p.id === productToDelete)?.name}</span>? This action is permanent and will invalidate all affiliate links.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 mt-8">
                        <Button 
                            onClick={handleDelete} 
                            className="bg-rose-600 hover:bg-rose-500 w-full h-12 font-black uppercase tracking-widest text-[10px] rounded-xl shadow-lg shadow-rose-500/20"
                        >
                            Delete Permanently
                        </Button>
                        <Button 
                            variant="ghost"
                            onClick={() => setIsDeleteOpen(false)} 
                            className="w-full h-12 font-black uppercase tracking-widest text-[10px] text-zinc-500 hover:text-white rounded-xl"
                        >
                            Keep Product
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Product Details</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Price</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Visits</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">ATC</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Sales</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Revenue</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Package className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Products Found</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product) => (
                                <TableRow key={product.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-14 w-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden transition-all group-hover:scale-105 group-hover:border-indigo-500/50">
                                                {product.imageUrl ? <img src={product.imageUrl} className="object-cover w-full h-full" alt="" /> : <Package className="w-5 h-5 text-zinc-700" />}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-black text-sm text-white uppercase tracking-tight truncate">{product.name}</p>
                                                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter truncate max-w-[150px]">{product.description || "ID: " + product.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center font-black text-white text-sm">₹{product.price}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-zinc-100">{product.visits_count || 0}</span>
                                            <Eye className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-zinc-100">{product.atc_count || 0}</span>
                                            <ShoppingCart className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-emerald-400">{product.sales_count || 0}</span>
                                            <TrendingUp className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="text-sm font-black text-indigo-400">₹{product.revenue?.toLocaleString() || 0}</span>
                                            <DollarSign className="w-3 h-3 text-zinc-700" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                        <div className="flex items-center justify-end gap-3">
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        className="h-10 px-4 bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600 hover:text-white font-black uppercase text-[10px] tracking-widest rounded-xl transition-all"
                                                        onClick={() => {
                                                            setSelectedProductId(product.id);
                                                            setGeneratedLink("");
                                                        }}
                                                    >
                                                        <Link2 className="w-3.5 h-3.5 mr-2" />
                                                        Generate Link
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="bg-zinc-950 border-zinc-800 p-8 text-white max-w-lg">
                                                    <DialogHeader>
                                                        <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter text-white">Affiliate Link Base</DialogTitle>
                                                    </DialogHeader>
                                                    <div className="space-y-8 py-8">
                                                        <div className="grid gap-3">
                                                            <Label className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500">Select Target Marketer</Label>
                                                            <Select onValueChange={setSelectedMarketerId}>
                                                                <SelectTrigger className="bg-zinc-900 border-zinc-800 h-14 font-black uppercase tracking-tight text-white">
                                                                    <SelectValue placeholder="CHOOSE MARKETER" />
                                                                </SelectTrigger>
                                                                <SelectContent className="bg-zinc-900 border-zinc-800">
                                                                    {marketers.length === 0 ? (
                                                                        <SelectItem value="none" disabled>NO MARKETERS YET</SelectItem>
                                                                    ) : (
                                                                        marketers.map(m => (
                                                                            <SelectItem key={m.id} value={m.id} className="font-black uppercase tracking-tighter text-xs">
                                                                                {m.name} ({m.email})
                                                                            </SelectItem>
                                                                        ))
                                                                    )}
                                                                </SelectContent>
                                                            </Select>
                                                        </div>

                                                        {generatedLink && (
                                                            <div className="group relative">
                                                                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                                                                <div className="relative p-6 bg-zinc-950 rounded-2xl border border-zinc-800 break-all select-all font-mono">
                                                                    <p className="text-[11px] text-indigo-400 leading-relaxed">{generatedLink}</p>
                                                                    <Button
                                                                        variant="ghost"
                                                                        className="absolute top-2 right-2 h-8 w-8 p-0"
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(generatedLink);
                                                                            toast.success("Link copied!");
                                                                        }}
                                                                    >
                                                                        <Link2 className="h-4 w-4" />
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <DialogFooter>
                                                        <Button
                                                            onClick={handleGenerateLink}
                                                            disabled={!selectedMarketerId}
                                                            className="bg-white hover:bg-zinc-200 text-black w-full h-14 font-black uppercase tracking-widest text-xs rounded-xl"
                                                        >
                                                            {generatedLink ? "REGENERATE SYSTEM LINK" : "INITIALIZE AFFILIATE TRACKING"}
                                                        </Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>

                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="h-10 w-10 text-zinc-500 hover:text-white hover:bg-white/5 rounded-xl"
                                                onClick={() => {
                                                    setEditingProduct(product);
                                                    setIsEditOpen(true);
                                                }}
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="h-10 w-10 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/5 rounded-xl"
                                                onClick={() => confirmDelete(product.id)}
                                            >
                                                <Trash2 className="w-4 h-4" />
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
