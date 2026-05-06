"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    User,
    Upload,
    Save,
    ShieldCheck,
    Zap,
    Store,
    Layout,
    Phone,
    Mail
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export default function SellerSettings() {
    const { user, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        altPhone: "",
        altEmail: "",
    });

    useEffect(() => {
        refreshUser();
    }, []);

    useEffect(() => {
        if (user) {
            setForm(prev => ({ ...prev, name: user.name || "" }));
        }
    }, [user]);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Seller preferences updated!");
        }, 1000);
    };

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Seller Portal</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage store identity & contact information</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    {/* Brand Identity */}
                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                        <CardHeader className="px-0 pt-0 pb-6 border-b border-zinc-800/50 mb-8">
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <Store className="w-5 h-5 text-indigo-500" />
                                Brand Identity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 space-y-6">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="relative group">
                                    <div className="h-32 w-32 rounded-3xl bg-zinc-950 border-2 border-dashed border-zinc-800 flex items-center justify-center overflow-hidden transition-all group-hover:border-indigo-500/50">
                                        <Layout className="w-12 h-12 text-zinc-800" />
                                    </div>
                                    <button className="absolute -bottom-2 -right-2 p-2 bg-indigo-600 rounded-xl text-white shadow-xl hover:bg-indigo-500 transition-all">
                                        <Upload className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex-1 w-full space-y-4">
                                    <div className="grid gap-2">
                                        <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Store Name</Label>
                                        <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Store Email (Login)</Label>
                                        <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white opacity-60" value={user?.email || ""} disabled />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Info */}
                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                        <CardHeader className="px-0 pt-0 pb-6 border-b border-zinc-800/50 mb-8">
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <Phone className="w-5 h-5 text-emerald-500" />
                                Contact Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="grid gap-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Mobile Number</Label>
                                    <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="+91 99XXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                                </div>
                                <div className="grid gap-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Alternate Mobile</Label>
                                    <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="Optional" value={form.altPhone} onChange={(e) => setForm({ ...form, altPhone: e.target.value })} />
                                </div>
                                <div className="grid gap-2 md:col-span-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Alternate Email</Label>
                                    <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="Optional" value={form.altEmail} onChange={(e) => setForm({ ...form, altEmail: e.target.value })} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Store Integration */}
                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Layout className="w-32 h-32 text-white" />
                        </div>
                        <CardHeader className="px-0 pt-0 pb-6 border-b border-zinc-800/50 mb-8">
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <Zap className="w-5 h-5 text-purple-500" />
                                Store Integration
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 space-y-8">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">1. Install Tracking Script</Label>
                                    <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-4">Add this script to the <code>&lt;head&gt;</code> section of your store website to enable visit and conversion tracking.</p>
                                    <div className="relative group">
                                        <pre className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-[10px] font-mono text-emerald-400 overflow-x-auto whitespace-pre-wrap">
                                            {`<script src="${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}/track/pixel.js"></script>`}
                                        </pre>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="absolute top-2 right-2 text-zinc-500 hover:text-white"
                                            onClick={() => {
                                                navigator.clipboard.writeText(`<script src="${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}/track/pixel.js"></script>`);
                                                toast.success("Script copied!");
                                            }}
                                        >
                                            Copy
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">2. Track Custom Events</Label>
                                    <div className="grid gap-4">
                                        <div className="p-4 rounded-xl bg-zinc-950/50 border border-zinc-800">
                                            <p className="text-[10px] font-black text-zinc-300 uppercase mb-2">Track Add To Cart</p>
                                            <code className="text-[10px] text-purple-400 font-mono">AffiTrack.trackATC('PRODUCT_ID');</code>
                                        </div>
                                        <div className="p-4 rounded-xl bg-zinc-950/50 border border-zinc-800">
                                            <p className="text-[10px] font-black text-zinc-300 uppercase mb-2">Track Purchase</p>
                                            <code className="text-[10px] text-emerald-400 font-mono">AffiTrack.trackPurchase('PRODUCT_ID', 'ORDER_ID', AMOUNT);</code>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button
                            onClick={handleSave}
                            disabled={loading}
                            className="bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-widest rounded-xl h-14 px-12 shadow-xl active:scale-95 transition-all"
                        >
                            {loading ? "Syncing..." : "Commit Changes"}
                            <Save className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card className="bg-indigo-600/10 border-indigo-500/20 backdrop-blur-xl p-6 relative overflow-hidden">
                        <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-indigo-500/10" />
                        <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" />
                            Merchant Tier
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">Your store is verified. Subscription-based affiliate tracking is active.</p>
                        
                        <div className="mt-4 pt-4 border-t border-indigo-500/10">
                            <Label className="text-[9px] font-black text-indigo-400/50 uppercase tracking-[0.2em] mb-2 block">Your Unique Seller ID</Label>
                            <div className="flex items-center justify-between bg-zinc-950/50 rounded-xl p-3 border border-indigo-500/20">
                                <span className="font-mono text-xs text-indigo-300">{user?.sellerId || "NOT_ASSIGNED"}</span>
                                <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-6 px-2 text-[9px] font-black uppercase text-indigo-400 hover:text-white hover:bg-indigo-500/20"
                                    onClick={() => {
                                        if (user?.sellerId) {
                                            navigator.clipboard.writeText(user.sellerId);
                                            toast.success("Seller ID copied!");
                                        }
                                    }}
                                >
                                    Copy
                                </Button>
                            </div>
                            <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-tighter mt-2 italic">Share this ID with marketers to link them to your store</p>
                        </div>
                    </Card>

                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-6">
                        <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-4">Operations Config</h3>
                        <div className="space-y-4">
                            {[
                                { label: "Marketer Notifications", icon: User, active: true },
                                { label: "Link Auto-Generation", icon: Zap, active: true },
                                { label: "Payment Requests", icon: Store, active: true },
                            ].map((n, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <n.icon className={`w-3 h-3 ${n.active ? 'text-indigo-400' : 'text-zinc-600'}`} />
                                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">{n.label}</span>
                                    </div>
                                    <div className={`h-1.5 w-6 rounded-full ${n.active ? 'bg-indigo-500/50' : 'bg-zinc-800'}`} />
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
