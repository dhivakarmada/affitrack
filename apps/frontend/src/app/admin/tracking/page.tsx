"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Link2, Eye, ExternalLink, Globe, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { toast } from "react-hot-toast";

export default function AdminTracking() {
    const [data, setData] = useState<any>({ visits: [], total: 0, page: 1, totalPages: 1 });
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchLogs = async (p: number = 1) => {
        try {
            const res = await api.get(`/admin/tracking-logs?page=${p}&limit=30`);
            setData(res.data.data);
        } catch (error) {
            toast.error("Failed to load tracking data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchLogs(page); }, [page]);

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Link Tracking</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">
                        Real-time visit logs across all affiliate links &middot; {data.total} total visits
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { label: "Total Visits", value: data.total, icon: Eye, color: "text-indigo-400", bg: "bg-indigo-400/10" },
                    { label: "Pages", value: `${data.page} / ${data.totalPages}`, icon: Globe, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    { label: "Per Page", value: data.visits?.length || 0, icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10" },
                ].map((s) => (
                    <Card key={s.label} className="bg-zinc-900/50 border-zinc-800/50 p-5 backdrop-blur-xl relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-24 h-24 ${s.bg} blur-[48px] -mr-8 -mt-8 opacity-40`} />
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2"><s.icon className={`w-3 h-3 ${s.color}`} />{s.label}</p>
                        <p className="text-2xl font-black text-white mt-1">{s.value}</p>
                    </Card>
                ))}
            </div>

            {/* Table */}
            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Marketer</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14">Product / Website</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Source</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Device</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(data.visits || []).length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Link2 className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Tracking Data Yet</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.visits.map((v: any) => (
                                <TableRow key={v.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-4">
                                        <div>
                                            <p className="font-black text-sm text-white uppercase tracking-tight">{v.marketer?.name || "Unknown"}</p>
                                            <p className="text-[10px] text-zinc-500 font-mono">{v.marketer?.marketerId || v.marketerId}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-xs font-bold text-zinc-300">{v.product?.name || "Website Visit"}</p>
                                            {v.product?.websiteUrl && (
                                                <p className="text-[10px] text-indigo-400/60 truncate max-w-[200px]">{v.product.websiteUrl}</p>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded uppercase">
                                            {v.source || v.utmSource || "direct"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className="text-[10px] font-bold text-zinc-500 uppercase">{v.deviceType || "—"}</span>
                                    </TableCell>
                                    <TableCell className="text-right pr-8 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                                        {new Date(v.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                {/* Pagination */}
                {data.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-3 py-6 border-t border-zinc-800/50">
                        <Button disabled={page <= 1} variant="ghost" className="text-xs font-black uppercase tracking-widest" onClick={() => setPage(p => Math.max(1, p - 1))}>
                            Previous
                        </Button>
                        <span className="text-xs text-zinc-500 font-mono">{page} / {data.totalPages}</span>
                        <Button disabled={page >= data.totalPages} variant="ghost" className="text-xs font-black uppercase tracking-widest" onClick={() => setPage(p => p + 1)}>
                            Next
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
