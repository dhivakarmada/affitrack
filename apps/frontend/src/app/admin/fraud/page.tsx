"use client";

import React, { useEffect, useState } from "react";
import {
    ShieldAlert,
    AlertTriangle,
    Eye,
    ShieldBan,
    RefreshCcw,
    Activity,
    DollarSign,
    User
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function FraudMonitor() {
    const [fraudLogs, setFraudLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchFraudLogs = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get("/admin/logs/fraud");
            setFraudLogs(response.data.data);
        } catch (error) {
            toast.error("Failed to load fraud data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchFraudLogs(); }, []);

    const handleSuspend = async (marketerId: string) => {
        try {
            await apiClient.patch(`/admin/users/${marketerId}/status`, { status: "blocked" });
            toast.success("Account suspended for fraud investigation");
            fetchFraudLogs();
        } catch (error) {
            toast.error("Failed to suspend account");
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black text-white italic uppercase tracking-tight flex items-center gap-3">
                        <ShieldAlert className="w-8 h-8 text-rose-500" />
                        Fraud Monitor
                    </h1>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">
                        Detect and respond to suspicious affiliate activity
                    </p>
                </div>
                <button
                    onClick={fetchFraudLogs}
                    className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all text-zinc-400 hover:text-white"
                >
                    <RefreshCcw size={18} />
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Alerts</span>
                    </div>
                    <p className="text-3xl font-black text-rose-400">{fraudLogs.length}</p>
                </div>
                <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Flagged Revenue</span>
                    </div>
                    <p className="text-3xl font-black text-amber-400">
                        ₹{fraudLogs.reduce((acc: number, l: any) => acc + Number(l.commissionAmount || 0), 0).toLocaleString()}
                    </p>
                </div>
                <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4 text-purple-400" />
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Unique Suspects</span>
                    </div>
                    <p className="text-3xl font-black text-purple-400">
                        {new Set(fraudLogs.map((l: any) => l.marketerId)).size}
                    </p>
                </div>
            </div>

            {/* Fraud Events Console */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden font-mono text-[13px]">
                <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex justify-between items-center">
                    <span className="text-zinc-400 flex items-center gap-2">
                        <Activity size={14} className="text-rose-500 animate-pulse" />
                        FRAUD_DETECTION_ENGINE • LIVE
                    </span>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                    </div>
                </div>

                <div className="max-h-[600px] overflow-y-auto divide-y divide-zinc-800/50">
                    {loading ? (
                        <div className="p-10 text-center text-zinc-600 animate-pulse">Scanning threat matrix...</div>
                    ) : fraudLogs.length === 0 ? (
                        <div className="p-12 text-center">
                            <ShieldAlert className="w-12 h-12 text-emerald-500/30 mx-auto mb-4" />
                            <p className="text-zinc-500 font-medium">All clear. No suspicious activity detected.</p>
                        </div>
                    ) : (
                        fraudLogs.map((log) => (
                            <div key={log.id} className="p-4 flex gap-6 hover:bg-zinc-800/30 transition-colors border-l-2 border-red-500 border-opacity-30 items-center">
                                <span className="text-zinc-600 shrink-0 text-xs">
                                    [{new Date(log.createdAt).toLocaleString()}]
                                </span>
                                <span className="text-red-400 shrink-0 font-bold text-xs uppercase">
                                    ⚠ ALERT
                                </span>
                                <div className="flex-1">
                                    <p className="text-zinc-200 text-sm">
                                        <span className="text-purple-400 font-bold">{log.marketer?.name}</span>
                                        {" — "}Order #{log.orderId}
                                    </p>
                                    <p className="text-zinc-500 text-xs mt-0.5">{log.fraudReason}</p>
                                </div>
                                <span className="text-amber-400 font-black text-sm shrink-0">
                                    ₹{Number(log.commissionAmount).toLocaleString()}
                                </span>
                                <div className="flex gap-2 shrink-0">
                                    <button className="text-zinc-500 hover:text-white text-xs flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-all">
                                        <Eye size={12} /> Inspect
                                    </button>
                                    <button
                                        onClick={() => handleSuspend(log.marketerId)}
                                        className="text-rose-400 hover:text-white hover:bg-rose-600 text-xs flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/30 transition-all"
                                    >
                                        <ShieldBan size={12} /> Suspend
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
