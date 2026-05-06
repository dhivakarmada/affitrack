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
    Bell,
    Globe,
    Zap,
    Phone,
    Mail,
    Copy,
    Check,
    Hash
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export default function MarketerSettings() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        altPhone: "",
        altEmail: "",
        upiId: "",
        bankName: "",
        bankAccount: "",
        bankIfsc: "",
    });

    useEffect(() => {
        if (user) {
            setForm(prev => ({ ...prev, name: user.name || "" }));
        }
    }, [user]);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Settings saved successfully");
        }, 1000);
    };

    const copyId = () => {
        const id = (user as any)?.marketerId || user?.id;
        navigator.clipboard.writeText(id);
        setCopied(true);
        toast.success("Marketer ID copied!");
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Preferences</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Configure your account & contact details</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    {/* Marketer Unique ID */}
                    <Card className="bg-indigo-600/5 border-indigo-500/20 backdrop-blur-xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                                    <Hash className="w-4 h-4" />
                                    Your Unique Marketer ID
                                </h3>
                                <p className="text-[10px] text-zinc-500">Share this ID with sellers to get added to their affiliate network</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <code className="text-lg font-black text-indigo-300 bg-zinc-950 border border-indigo-500/30 px-5 py-2.5 rounded-xl font-mono tracking-widest">
                                    {(user as any)?.marketerId || user?.id?.substring(0, 12)}
                                </code>
                                <button
                                    onClick={copyId}
                                    className="p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-all"
                                >
                                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </Card>

                    {/* Profile */}
                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                        <CardHeader className="px-0 pt-0 pb-6 border-b border-zinc-800/50 mb-8">
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <User className="w-5 h-5 text-indigo-500" />
                                Public Identity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 space-y-6">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="relative group">
                                    <div className="h-32 w-32 rounded-3xl bg-zinc-950 border-2 border-dashed border-zinc-800 flex items-center justify-center overflow-hidden transition-all group-hover:border-indigo-500/50">
                                        <User className="w-12 h-12 text-zinc-800" />
                                    </div>
                                    <button className="absolute -bottom-2 -right-2 p-2 bg-indigo-600 rounded-xl text-white shadow-xl hover:bg-indigo-500 transition-all">
                                        <Upload className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex-1 w-full space-y-4">
                                    <div className="grid gap-2">
                                        <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Display Name</Label>
                                        <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email Address (Login)</Label>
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

                    {/* Payment Details (UPI / Bank) */}
                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                        <CardHeader className="px-0 pt-0 pb-6 border-b border-zinc-800/50 mb-8">
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <Mail className="w-5 h-5 text-amber-500" />
                                Payment Details
                            </CardTitle>
                            <p className="text-[10px] text-zinc-500 mt-1">Required for receiving withdrawals from sellers</p>
                        </CardHeader>
                        <CardContent className="px-0 space-y-6">
                            <div className="grid gap-2">
                                <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">UPI ID</Label>
                                <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="yourname@upi" value={form.upiId || ""} onChange={(e) => setForm({ ...form, upiId: e.target.value })} />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="grid gap-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Bank Name</Label>
                                    <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="State Bank of India" value={form.bankName || ""} onChange={(e) => setForm({ ...form, bankName: e.target.value })} />
                                </div>
                                <div className="grid gap-2">
                                    <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">IFSC Code</Label>
                                    <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="SBIN0001234" value={form.bankIfsc || ""} onChange={(e) => setForm({ ...form, bankIfsc: e.target.value })} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Bank Account Number</Label>
                                <Input className="bg-zinc-950 border-zinc-800 rounded-xl h-12 px-4 text-white" placeholder="Enter account number" value={form.bankAccount || ""} onChange={(e) => setForm({ ...form, bankAccount: e.target.value })} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button
                            onClick={handleSave}
                            disabled={loading}
                            className="bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-widest rounded-xl h-14 px-12 shadow-xl active:scale-95 transition-all"
                        >
                            {loading ? "Syncing..." : "Update Preferences"}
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
                            Security Tier
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">Your account is verified. Share your Marketer ID with sellers to start earning.</p>
                    </Card>

                    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-6">
                        <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-4">Notification Node</h3>
                        <div className="space-y-4">
                            {[
                                { label: "Sale Alerts", icon: Bell, active: true },
                                { label: "Network Pings", icon: Globe, active: false },
                                { label: "System Reports", icon: ShieldCheck, active: true },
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
