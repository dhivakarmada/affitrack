"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Search, ShieldCheck, ShieldBan, Trash2, UserPlus, MoreVertical
} from "lucide-react";
import { Input } from "@/components/ui/input";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function AdminSellers() {
    const [sellers, setSellers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchSellers = async () => {
        setLoading(true);
        try {
            const res = await apiClient.get("/admin/users/sellers");
            setSellers(res.data.data);
        } catch (error) {
            toast.error("Failed to load sellers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchSellers(); }, []);

    const handleStatus = async (id: string, status: string) => {
        try {
            await apiClient.patch(`/admin/users/${id}/status`, { status });
            toast.success(`Seller ${status === "blocked" ? "suspended" : "activated"}`);
            fetchSellers();
        } catch (error) {
            toast.error("Action failed");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Permanently delete this seller and all their data?")) return;
        try {
            await apiClient.delete(`/admin/users/${id}`);
            toast.success("Seller removed");
            fetchSellers();
        } catch (error) {
            toast.error("Deletion failed");
        }
    };

    const filtered = sellers.filter(s =>
        s.name?.toLowerCase().includes(search.toLowerCase()) ||
        s.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-white italic uppercase tracking-tight">Platform Sellers</h1>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Monitor and manage all seller accounts</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <Input
                            placeholder="Search sellers..."
                            className="bg-zinc-900 border-zinc-800 pl-9 w-64 rounded-xl"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <Card className="bg-zinc-900/40 border-zinc-800 overflow-hidden shadow-2xl">
                <Table>
                    <TableHeader className="bg-zinc-800/50">
                        <TableRow className="border-zinc-800">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest pl-6">Seller</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest text-center">Products</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest text-center">Purchases</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest text-center">Status</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest text-right pr-6">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={5} className="text-center py-16 animate-pulse text-zinc-600">Loading sellers...</TableCell></TableRow>
                        ) : filtered.length === 0 ? (
                            <TableRow><TableCell colSpan={5} className="text-center py-16 text-zinc-600">No sellers found.</TableCell></TableRow>
                        ) : (
                            filtered.map((s) => (
                                <TableRow key={s.id} className="border-zinc-800 hover:bg-zinc-800/30 transition-colors group">
                                    <TableCell className="pl-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <Avatar className="h-10 w-10 border border-zinc-700">
                                                <AvatarImage src={`https://avatar.iran.liara.run/username?username=${s.name}`} />
                                                <AvatarFallback className="bg-zinc-800">{s.name?.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold text-sm flex items-center gap-1.5">
                                                    {s.name}
                                                    {s.status === "active" && <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                                                </p>
                                                <p className="text-[10px] text-zinc-500 font-medium">{s.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center text-sm font-medium">{s._count?.products || 0}</TableCell>
                                    <TableCell className="text-center text-sm font-bold text-white">{s._count?.purchases || 0}</TableCell>
                                    <TableCell className="text-center">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${s.status === "active"
                                                ? "bg-emerald-500/10 text-emerald-500"
                                                : "bg-rose-500/10 text-rose-500"
                                            }`}>
                                            {s.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right pr-6">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                            {s.status === "active" ? (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 text-[10px] font-bold uppercase h-7 px-3"
                                                    onClick={() => handleStatus(s.id, "blocked")}
                                                >
                                                    <ShieldBan className="w-3 h-3 mr-1" /> Suspend
                                                </Button>
                                            ) : (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 text-[10px] font-bold uppercase h-7 px-3"
                                                    onClick={() => handleStatus(s.id, "active")}
                                                >
                                                    <ShieldCheck className="w-3 h-3 mr-1" /> Activate
                                                </Button>
                                            )}
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 text-[10px] font-bold uppercase h-7 px-3"
                                                onClick={() => handleDelete(s.id)}
                                            >
                                                <Trash2 className="w-3 h-3 mr-1" /> Delete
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
