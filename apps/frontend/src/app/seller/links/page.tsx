"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Link2, Copy, Check, ExternalLink, Users, Package } from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function SellerLinks() {
    const [links, setLinks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        const fetchLinks = async () => {
            try {
                const res = await apiClient.get("/seller/affiliate-links");
                setLinks(res.data.data);
            } catch (error) {
                toast.error("Failed to load affiliate links");
            } finally {
                setLoading(false);
            }
        };
        fetchLinks();
    }, []);

    const copyLink = (id: string, link: string) => {
        navigator.clipboard.writeText(link);
        setCopiedId(id);
        toast.success("Link copied!");
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Affiliate Links</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">All generated tracking links across your products</p>
            </div>

            <Card className="bg-zinc-900/50 border-zinc-800/50 overflow-hidden backdrop-blur-xl">
                <div className="p-4 border-b border-zinc-800/50 bg-zinc-950/20 flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-indigo-400" />
                    <h2 className="text-sm font-black text-white uppercase tracking-widest italic">Link Registry</h2>
                    <span className="ml-auto text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{links.length} Links</span>
                </div>

                <Table>
                    <TableHeader className="bg-zinc-950/50 border-b border-zinc-800/50">
                        <TableRow className="border-zinc-800/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 pl-8">Product</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Marketer</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14">Tracking Link</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-center">Created</TableHead>
                            <TableHead className="text-zinc-500 uppercase text-[10px] font-black tracking-[0.2em] h-14 text-right pr-8">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-64 text-center text-zinc-600 animate-pulse">
                                    Loading links...
                                </TableCell>
                            </TableRow>
                        ) : links.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-64 text-center">
                                    <div className="flex flex-col items-center gap-2 opacity-20">
                                        <Link2 className="w-12 h-12" />
                                        <p className="font-black uppercase tracking-widest text-xs italic">No Links Generated Yet</p>
                                        <p className="text-[10px] text-zinc-600">Go to Products → Generate Affiliate Link</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            links.map((link) => (
                                <TableRow key={link.id} className="border-zinc-800/50 hover:bg-zinc-800/20 transition-all group">
                                    <TableCell className="pl-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                                                <Package className="w-4 h-4 text-indigo-400" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-white">{link.product?.name || "Unknown"}</p>
                                                <p className="text-[10px] text-zinc-500">₹{link.product?.price?.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex flex-col items-center gap-1">
                                            <span className="text-xs font-bold text-zinc-300">{link.marketer?.name || "—"}</span>
                                            <span className="text-[9px] font-mono text-zinc-600 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                                                {link.marketer?.marketerId || link.marketer?.email}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 max-w-[300px]">
                                            <code className="text-[10px] text-indigo-400/80 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 truncate block">
                                                {link.fullLink}
                                            </code>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className="text-[10px] font-bold text-zinc-500 uppercase">
                                            {new Date(link.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right pr-8">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => copyLink(link.id, link.fullLink)}
                                                className="text-zinc-500 hover:text-white text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-all"
                                            >
                                                {copiedId === link.id ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                                                {copiedId === link.id ? "Copied" : "Copy"}
                                            </button>
                                            <a
                                                href={link.fullLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-zinc-500 hover:text-white p-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-all"
                                            >
                                                <ExternalLink size={12} />
                                            </a>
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
