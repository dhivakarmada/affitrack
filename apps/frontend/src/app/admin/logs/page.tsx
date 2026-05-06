"use client";

import React, { useEffect, useState } from "react";
import {
    ShieldAlert,
    Terminal,
    Search,
    Filter,
    RefreshCcw,
    User,
    Activity,
    AlertOctagon,
    Eye
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function SecurityManagement() {
    const [logs, setLogs] = useState<any[]>([]);
    const [fraudLogs, setFraudLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<"security" | "fraud">("security");

    const fetchData = async () => {
        setLoading(true);
        try {
            if (view === "security") {
                const response = await apiClient.get("/admin/logs/security");
                setLogs(response.data.data);
            } else {
                const response = await apiClient.get("/admin/logs/fraud");
                setFraudLogs(response.data.data);
            }
        } catch (error) {
            toast.error("Failed to sync logs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [view]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold font-display">Security & Oversight</h2>
                    <p className="text-zinc-500">Monitor system activity and detect irregular patterns</p>
                </div>
                <button
                    onClick={fetchData}
                    className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all text-zinc-400 hover:text-white"
                >
                    <RefreshCcw size={18} />
                </button>
            </div>

            <div className="flex gap-4">
                <div className="bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 flex">
                    <button
                        onClick={() => setView("security")}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${view === "security" ? "bg-zinc-800 text-white" : "text-zinc-500"}`}
                    >
                        <Terminal size={18} />
                        System Logs
                    </button>
                    <button
                        onClick={() => setView("fraud")}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${view === "fraud" ? "bg-zinc-800 text-white" : "text-zinc-500"}`}
                    >
                        <AlertOctagon size={18} />
                        Fraud Alerts
                    </button>
                </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden font-mono text-[13px]">
                <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex justify-between items-center">
                    <span className="text-zinc-400 flex items-center gap-2">
                        <Activity size={14} className="text-emerald-500" />
                        Live Console: {view === "security" ? "PLATFORM_AUTH_LOGS" : "AD_FRAUD_TRACKER"}
                    </span>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                    </div>
                </div>

                <div className="max-h-[600px] overflow-y-auto divide-y divide-zinc-800/50 scrollbar-thin scrollbar-trigger">
                    {loading ? (
                        <div className="p-10 text-center text-zinc-600 animate-pulse">Establishing secure link...</div>
                    ) : view === "security" ? (
                        logs.length === 0 ? <div className="p-8 text-zinc-700">No security events recorded.</div> :
                            logs.map((log) => (
                                <div key={log.id} className="p-4 flex gap-6 hover:bg-zinc-800/30 transition-colors">
                                    <span className="text-zinc-600 shrink-0">[{new Date(log.createdAt).toLocaleTimeString()}]</span>
                                    <span className={`font-bold shrink-0 w-32 ${log.action === "SUSPENSION" ? "text-red-400" : log.action === "LOGIN" ? "text-emerald-400" : "text-purple-400"
                                        }`}>{log.action}</span>
                                    <span className="text-zinc-300 flex-1">{log.details}</span>
                                    <span className="text-zinc-600 italic">via {log.ipAddress || "system"}</span>
                                </div>
                            ))
                    ) : (
                        fraudLogs.length === 0 ? <div className="p-8 text-zinc-700">Clean slate: 0 suspicious events detected.</div> :
                            fraudLogs.map((log) => (
                                <div key={log.id} className="p-4 flex gap-6 hover:bg-zinc-800/30 transition-colors border-l-2 border-red-500 border-opacity-30">
                                    <span className="text-red-400 shrink-0 font-bold">ALERT</span>
                                    <span className="text-zinc-400 shrink-0">[{log.marketer.name}]</span>
                                    <span className="text-zinc-200 flex-1">Suspicious conversion on Order #{log.orderId}: {log.fraudReason}</span>
                                    <button className="text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors">
                                        <Eye size={12} /> Inspect
                                    </button>
                                </div>
                            ))
                    )}
                </div>
            </div>
        </div>
    );
}
