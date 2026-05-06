"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { CreditCard, Plus, Pencil, Trash2, Crown, Zap, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import api from "@/lib/api";
import { toast } from "react-hot-toast";

export default function AdminSubscriptions() {
    const [plans, setPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ name: "", price: 0, maxLinks: 10, features: "" });
    const [editId, setEditId] = useState<string | null>(null);

    const fetchPlans = async () => {
        try {
            const res = await api.get("/admin/plans");
            setPlans(res.data.data);
        } catch (error) {
            toast.error("Failed to load subscription plans");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchPlans(); }, []);

    const handleSave = async () => {
        try {
            if (editId) {
                await api.put(`/admin/plans/${editId}`, { ...form, price: Number(form.price), maxLinks: Number(form.maxLinks) });
                toast.success("Plan updated!");
            } else {
                await api.post("/admin/plans", { ...form, price: Number(form.price), maxLinks: Number(form.maxLinks) });
                toast.success("Plan created!");
            }
            fetchPlans();
            setForm({ name: "", price: 0, maxLinks: 10, features: "" });
            setEditId(null);
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to save plan");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this subscription plan?")) return;
        try {
            await api.delete(`/admin/plans/${id}`);
            toast.success("Plan deleted!");
            fetchPlans();
        } catch {
            toast.error("Failed to delete plan");
        }
    };

    const startEdit = (plan: any) => {
        setEditId(plan.id);
        setForm({ name: plan.name, price: plan.price, maxLinks: plan.maxLinks, features: plan.features || "" });
    };

    const tierColors = ["from-zinc-600 to-zinc-400", "from-indigo-600 to-blue-400", "from-amber-500 to-yellow-300"];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Subscriptions</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage seller subscription plans & pricing</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button onClick={() => { setEditId(null); setForm({ name: "", price: 0, maxLinks: 10, features: "" }); }} className="bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-tighter rounded-xl px-6 py-6 h-auto shadow-indigo-900/20 shadow-xl border-t border-white/10">
                            <Plus className="w-5 h-5 mr-2" />
                            New Plan
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">{editId ? "Edit Plan" : "Create Plan"}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-5 py-4">
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Plan Name</Label>
                                <Input placeholder="e.g. Pro Plan" className="bg-zinc-900 border-zinc-800 h-12 font-bold" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Price (₹/month)</Label>
                                    <Input type="number" placeholder="499" className="bg-zinc-900 border-zinc-800 h-12 font-black" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
                                </div>
                                <div className="grid gap-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Max Affiliate Links</Label>
                                    <Input type="number" placeholder="10" className="bg-zinc-900 border-zinc-800 h-12 font-black" value={form.maxLinks} onChange={(e) => setForm({ ...form, maxLinks: Number(e.target.value) })} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Features (comma-separated)</Label>
                                <Input placeholder="Real-time analytics, Custom links, Priority support" className="bg-zinc-900 border-zinc-800 h-12" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleSave} className="bg-white hover:bg-zinc-200 text-black w-full h-12 font-black uppercase tracking-widest text-xs">
                                {editId ? "Update Plan" : "Create Plan"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Plan Cards */}
            {plans.length > 0 && (
                <div className="grid gap-6 md:grid-cols-3">
                    {plans.map((plan, i) => (
                        <Card key={plan.id} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl overflow-hidden relative group">
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tierColors[i % tierColors.length]}`} />
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                                        {i === 0 ? <Zap className="w-4 h-4 text-zinc-400" /> : i === 1 ? <Crown className="w-4 h-4 text-indigo-400" /> : <Crown className="w-4 h-4 text-amber-400" />}
                                        {plan.name}
                                    </CardTitle>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white" onClick={() => startEdit(plan)}>
                                                    <Pencil className="w-3 h-3" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="bg-zinc-950 border-zinc-800 text-white p-8">
                                                <DialogHeader>
                                                    <DialogTitle className="text-xl font-black uppercase italic">Edit Plan</DialogTitle>
                                                </DialogHeader>
                                                <div className="space-y-5 py-4">
                                                    <div className="grid gap-2">
                                                        <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Plan Name</Label>
                                                        <Input className="bg-zinc-900 border-zinc-800 h-12 font-bold" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div className="grid gap-2">
                                                            <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Price</Label>
                                                            <Input type="number" className="bg-zinc-900 border-zinc-800 h-12 font-black" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
                                                        </div>
                                                        <div className="grid gap-2">
                                                            <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Max Links</Label>
                                                            <Input type="number" className="bg-zinc-900 border-zinc-800 h-12 font-black" value={form.maxLinks} onChange={(e) => setForm({ ...form, maxLinks: Number(e.target.value) })} />
                                                        </div>
                                                    </div>
                                                    <div className="grid gap-2">
                                                        <Label className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Features</Label>
                                                        <Input className="bg-zinc-900 border-zinc-800 h-12" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-500 w-full h-12 font-black uppercase tracking-widest text-xs">Save Changes</Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-rose-400" onClick={() => handleDelete(plan.id)}>
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-4xl font-black text-white tracking-tighter">
                                    ₹{plan.price}<span className="text-sm text-zinc-500 font-medium">/mo</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-zinc-400">
                                    <Users className="w-3 h-3" />
                                    <span className="font-bold">{plan._count?.subscriptions || 0} subscribers</span>
                                    <span className="text-zinc-600">•</span>
                                    <span>{plan.maxLinks} links max</span>
                                </div>
                                {plan.features && (
                                    <div className="space-y-1.5 pt-2 border-t border-zinc-800/50">
                                        {plan.features.split(",").map((f: string, j: number) => (
                                            <p key={j} className="text-[10px] text-zinc-500 font-medium flex items-center gap-2">
                                                <span className="h-1 w-1 rounded-full bg-indigo-500" />
                                                {f.trim()}
                                            </p>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {plans.length === 0 && !loading && (
                <Card className="bg-zinc-900/50 border-zinc-800/50 flex flex-col items-center justify-center py-20">
                    <CreditCard className="w-16 h-16 text-zinc-800 mb-4" />
                    <p className="font-black text-zinc-600 uppercase tracking-widest text-xs italic">No Subscription Plans Yet</p>
                    <p className="text-[10px] text-zinc-700 mt-1">Create your first plan to start monetizing the platform</p>
                </Card>
            )}
        </div>
    );
}
