"use client";

import React, { useEffect, useState } from "react";
import {
    DollarSign,
    Search,
    Download,
    CheckCircle2,
    Clock,
    AlertTriangle,
    ArrowUpRight
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function CommissionPayouts() {
    const [commissions, setCommissions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<string[]>([]);
    const [filter, setFilter] = useState("all");

    const fetchCommissions = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get("/admin/commissions");
            setCommissions(response.data.data);
        } catch (error) {
            toast.error("Failed to load commissions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCommissions();
    }, []);

    const handleMarkPaid = async () => {
        if (selected.length === 0) return;
        try {
            await apiClient.post("/admin/commissions/mark-paid", { ids: selected });
            toast.success(`${selected.length} commissions marked as paid`);
            setSelected([]);
            fetchCommissions();
        } catch (error) {
            toast.error("Process failed");
        }
    };

    const toggleSelect = (id: string) => {
        setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const filtered = commissions.filter(c => filter === "all" || c.payoutStatus === filter);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold font-display">Commissions & Payouts</h2>
                    <p className="text-zinc-500">Manage earnings distribution and review suspicious activities</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-xl transition-all text-sm font-medium">
                        <Download size={18} />
                        Export CSV
                    </button>
                    <button
                        disabled={selected.length === 0}
                        onClick={handleMarkPaid}
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl transition-all text-sm font-medium"
                    >
                        <CheckCircle2 size={18} />
                        Mark {selected.length > 0 ? selected.length : ""} as Paid
                    </button>
                </div>
            </div>

            <div className="flex gap-4 items-center">
                <div className="bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 flex">
                    {["all", "unpaid", "paid"].map((opt) => (
                        <button
                            key={opt}
                            onClick={() => setFilter(opt)}
                            className={`px-6 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === opt ? "bg-zinc-800 text-white" : "text-zinc-500"}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800 bg-zinc-800/20 text-xs uppercase tracking-wider text-zinc-500 font-bold">
                            <th className="px-6 py-4 w-10">
                                <input
                                    type="checkbox"
                                    className="rounded bg-zinc-800 border-zinc-700"
                                    onChange={(e) => setSelected(e.target.checked ? commissions.map(c => c.id) : [])}
                                />
                            </th>
                            <th className="px-6 py-4 font-bold">Marketer</th>
                            <th className="px-6 py-4 font-bold">Order Details</th>
                            <th className="px-6 py-4 font-bold">Commission</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                            <th className="px-6 py-4 text-right font-bold">Risk</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800 text-sm">
                        {loading ? (
                            <tr><td colSpan={6} className="text-center py-20 animate-pulse text-zinc-500">Loading commissions...</td></tr>
                        ) : (
                            filtered.map((comm) => (
                                <tr key={comm.id} className="group hover:bg-zinc-800/10">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(comm.id)}
                                            onChange={() => toggleSelect(comm.id)}
                                            className="rounded bg-zinc-800 border-zinc-700 text-purple-600 focus:ring-purple-500"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-zinc-100">{comm.marketer.name}</p>
                                        <p className="text-xs text-zinc-500">{comm.marketer.email}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-mono text-xs text-zinc-400">#{comm.orderId}</p>
                                        <p className="text-[10px] text-zinc-500">{new Date(comm.createdAt).toLocaleString()}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-emerald-400 font-bold text-base flex items-center gap-1">
                                            <DollarSign size={14} />
                                            {(Number(comm.commissionAmount) + Number(comm.bonusAmount)).toFixed(2)}
                                        </div>
                                        {Number(comm.bonusAmount) > 0 && <span className="text-[10px] text-purple-400">+${comm.bonusAmount} Bonus</span>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {comm.payoutStatus === "paid" ? (
                                                <span className="flex items-center gap-1.5 text-emerald-500">
                                                    <CheckCircle2 size={14} />
                                                    <span className="text-[10px] font-bold uppercase tracking-wide">Paid</span>
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1.5 text-amber-500">
                                                    <Clock size={14} />
                                                    <span className="text-[10px] font-bold uppercase tracking-wide">Unpaid</span>
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {comm.isSuspicious ? (
                                            <div className="flex flex-col items-end">
                                                <span className="flex items-center gap-1 text-red-400 text-xs font-bold">
                                                    <AlertTriangle size={14} /> High
                                                </span>
                                                <span className="text-[10px] text-zinc-500 mt-1">{comm.fraudReason}</span>
                                            </div>
                                        ) : (
                                            <span className="text-emerald-500/50 text-xs">Low Risk</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
