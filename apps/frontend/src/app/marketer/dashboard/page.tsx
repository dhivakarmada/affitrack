"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Activity,
    ShoppingCart,
    DollarSign,
    TrendingUp,
    MousePointer2,
    ArrowUpRight,
    Package,
    ArrowDownRight,
    Zap,
    Users
} from "lucide-react";
import { MultiAreaChart } from "@/components/analytics/AnalyticsCharts";
import api from "@/lib/api";

export default function MarketerDashboard() {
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
                console.error("Failed to fetch marketer data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const statCards = [
        {
            title: "Total Clicks",
            value: stats?.totalClicks || "0",
            icon: MousePointer2,
            trend: "+14.2%",
            trendUp: true,
            color: "text-indigo-400",
            bg: "bg-indigo-400/10"
        },
        {
            title: "Add-to-Carts",
            value: stats?.totalATC || "0",
            icon: ShoppingCart,
            trend: "+8.1%",
            trendUp: true,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10"
        },
        {
            title: "Conversions",
            value: stats?.totalPurchases || "0",
            icon: zapIcon,
            trend: "-2.4%",
            trendUp: false,
            color: "text-amber-400",
            bg: "bg-amber-400/10"
        },
        {
            title: "My Earnings",
            value: `₹${stats?.totalEarnings?.toLocaleString() || "0"}`,
            icon: DollarSign,
            trend: "+12.5%",
            trendUp: true,
            color: "text-violet-400",
            bg: "bg-violet-400/10"
        },
    ];

    function zapIcon(props: any) {
        return <Zap {...props} />
    }

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Overview</h1>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">REAL-TIME AFFILIATE PERFORMANCE TRACKING</p>
                </div>
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Live Network Activity</span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {statCards.map((stat, i) => (
                    <Card key={stat.title} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl hover:border-zinc-700 transition-all group overflow-hidden relative">
                        <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bg} blur-[64px] -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">{stat.title}</CardTitle>
                            <div className={`h-8 w-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center transition-all group-hover:border-zinc-600`}>
                                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div
                                id={`stat-value-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-3xl font-black tracking-tighter text-white"
                            >
                                {stat.value}
                            </div>
                            <div className="mt-2 flex items-center gap-1.5">
                                {stat.trendUp ? <ArrowUpRight className="w-3 h-3 text-emerald-500" /> : <ArrowDownRight className="w-3 h-3 text-rose-500" />}
                                <span className={`text-[10px] font-black uppercase tracking-tight ${stat.trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>{stat.trend}</span>
                                <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter">vs last 7d</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-7">
                <Card className="lg:col-span-4 bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                    <CardHeader className="px-0 pt-0 pb-8 border-b border-zinc-800/50 mb-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-indigo-500" />
                                    GROWTH TRENDS
                                </CardTitle>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">7-DAY PERFORMANCE MAPPING</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-indigo-500" />
                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Clicks</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-amber-500" />
                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Earnings</span>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                        <div className="h-[400px] w-full">
                            <MultiAreaChart
                                data={performanceData}
                                series={[
                                    { key: "clicks", name: "Clicks", color: "#6366f1" },
                                    { key: "atc", name: "Add to Cart", color: "#10b981" },
                                    { key: "earnings", name: "Earnings", color: "#f59e0b" }
                                ]}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3 bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                    <CardHeader className="px-0 pt-0 pb-8 border-b border-zinc-800/50 mb-8">
                        <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                            <Package className="w-5 h-5 text-emerald-500" />
                            TOP PRODUCTS
                        </CardTitle>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">BY CLICK PERFORMANCE</p>
                    </CardHeader>
                    <CardContent className="px-0">
                        <div className="space-y-6">
                            {(stats?.productPerformance || []).length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 opacity-20 italic">
                                    <Package className="w-12 h-12 mb-2" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">No Activity Yet</p>
                                </div>
                            ) : (
                                stats?.productPerformance.map((item: any, i: number) => (
                                    <div key={item.id || i} className="group relative flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800/50 rounded-2xl hover:border-indigo-500/30 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center font-black text-xs text-indigo-500 group-hover:scale-110 transition-transform">
                                                {i + 1}
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-white uppercase tracking-tight">{item.name}</p>
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter mt-0.5">Primary Link Active</p>
                                            </div>
                                        </div>
                                        <div className="text-right flex items-center gap-6">
                                            <div>
                                                <p className="text-sm font-black text-indigo-400">{item.clicks}</p>
                                                <p className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">Clicks</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-emerald-400">{item.atc || 0}</p>
                                                <p className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">ATC</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
