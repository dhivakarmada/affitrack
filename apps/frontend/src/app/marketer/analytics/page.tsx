"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Activity,
    MousePointer2,
    TrendingUp,
    DollarSign,
    ArrowUpRight,
    Target,
    Zap,
    Trophy,
    Flame
} from "lucide-react";
import { MultiAreaChart, DonutChart } from "@/components/analytics/AnalyticsCharts";
import api from "@/lib/api";

export default function MarketerAnalytics() {
    const [stats, setStats] = useState<any>(null);
    const [performanceData, setPerformanceData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dashboardRes, performanceRes] = await Promise.all([
                    api.get("/marketer/dashboard"),
                    api.get("/marketer/performance")
                ]);

                setStats(dashboardRes.data.data);
                setPerformanceData(performanceRes.data.data);
            } catch (error) {
                console.error("Failed to fetch marketer analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const clickToSaleRate = stats?.totalClicks ? (stats.totalPurchases / stats.totalClicks * 100).toFixed(2) : "0";

    // Distribution for Donut Chart
    const distributionData = [
        { name: "Clicks", value: stats?.totalClicks || 0, color: "#6366f1" },
        { name: "ATC", value: stats?.totalATC || 0, color: "#10b981" },
        { name: "Sales", value: stats?.totalPurchases || 0, color: "#f59e0b" },
    ];

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Insights</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">DEEP PERFORMANCE ANALYTICS & GROWTH MAPPING</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-7">
                {/* Main Trend Chart */}
                <Card className="lg:col-span-5 bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                    <CardHeader className="px-0 pt-0 pb-8 border-b border-zinc-800/50 mb-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-indigo-500" />
                                    PERFORMANCE MAPPING
                                </CardTitle>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">7-DAY HISTORICAL TRACKING</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                        <div className="h-[400px] w-full">
                            <MultiAreaChart
                                data={performanceData}
                                series={[
                                    { key: "clicks", name: "Clicks", color: "#6366f1" },
                                    { key: "revenue", name: "Earnings", color: "#f59e0b" }
                                ]}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Distribution Chart */}
                <Card className="lg:col-span-2 bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                    <CardHeader className="px-0 pt-0 pb-8 border-b border-zinc-800/50 mb-8">
                        <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                            <Target className="w-5 h-5 text-emerald-500" />
                            CONVERSION
                        </CardTitle>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">EVENT DISTRIBUTION</p>
                    </CardHeader>
                    <CardContent className="px-0 flex flex-col items-center">
                        <div className="h-[250px] w-full">
                            <DonutChart data={distributionData} />
                        </div>
                        <div className="mt-8 space-y-4 w-full">
                            {distributionData.map(d => (
                                <div key={d.name} className="flex items-center justify-between p-3 bg-zinc-950/50 border border-zinc-800/50 rounded-xl">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{d.name}</span>
                                    </div>
                                    <span className="text-xs font-black text-white">{d.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Efficiency Metrics */}
            <div className="grid gap-6 md:grid-cols-4">
                {[
                    { label: "LINK EFFICIENCY", value: `${clickToSaleRate}%`, icon: Zap, sub: "Click to Sale" },
                    { label: "EARNING SCORE", value: "9.2/10", icon: Trophy, sub: "vs Peer Average" },
                    { label: "RETENTION", value: "14.8%", icon: ArrowUpRight, sub: "Repeat Purchases" },
                    { label: "VELOCITY", value: "FAST", icon: Flame, sub: "Payout Readiness" }
                ].map((m, i) => (
                    <Card key={m.label} className="bg-zinc-950/50 border-zinc-800/50 hover:border-indigo-500/30 transition-all p-6 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 group-hover:scale-125 transition-all">
                            <m.icon className="w-24 h-24" />
                        </div>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">{m.label}</p>
                        <h3 className="text-2xl font-black text-white italic tracking-tighter">{m.value}</h3>
                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tight mt-1">{m.sub}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}
