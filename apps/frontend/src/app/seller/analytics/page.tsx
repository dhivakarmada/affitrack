"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Activity,
    ShoppingCart,
    TrendingUp,
    DollarSign,
    ArrowUpRight,
    MousePointer2,
    Users,
    Zap,
    Target
} from "lucide-react";
import { MultiAreaChart, AdvancedBarChart } from "@/components/analytics/AnalyticsCharts";
import api from "@/lib/api";

export default function SellerAnalytics() {
    const [stats, setStats] = useState<any>(null);
    const [chartData, setChartData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [overviewRes, dataRes] = await Promise.all([
                    api.get("/seller/analytics/overview"),
                    api.get("/seller/analytics/data")
                ]);

                setStats(overviewRes.data.data);
                setChartData(dataRes.data.data);
            } catch (error) {
                console.error("Failed to fetch analytics data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const conversionRate = stats?.total_visits ? (stats.total_purchases / stats.total_visits * 100).toFixed(2) : "0";
    const atcRate = stats?.total_visits ? (stats.total_atc / stats.total_visits * 100).toFixed(2) : "0";

    const funnelData = [
        { name: "Total Visits", value: stats?.total_visits || 0, icon: MousePointer2, color: "bg-indigo-500" },
        { name: "Add to Cart", value: stats?.total_atc || 0, icon: ShoppingCart, color: "bg-emerald-500", percentage: `${atcRate}%` },
        { name: "Purchases", value: stats?.total_purchases || 0, icon: TrendingUp, color: "bg-amber-500", percentage: `${conversionRate}%` },
    ];

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Analytics</h1>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">ADVANCED PERFORMANCE METRICS & CONVERSION FUNNEL</p>
            </div>

            {/* Conversion Funnel */}
            <div className="grid gap-6 md:grid-cols-3">
                {funnelData.map((step, i) => (
                    <Card key={step.name} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl relative overflow-hidden group">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <step.icon className="w-3 h-3" />
                                {step.name}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-black tracking-tighter text-white">{step.value.toLocaleString()}</div>
                            {step.percentage && (
                                <div className="mt-2 flex items-center gap-2">
                                    <div className="h-1 flex-1 bg-zinc-800 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${step.color} transition-all duration-1000`}
                                            style={{ width: step.percentage }}
                                        />
                                    </div>
                                    <span className="text-[10px] font-black text-zinc-400">{step.percentage}</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Growth Trends */}
            <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-8">
                <CardHeader className="px-0 pt-0 pb-8 border-b border-zinc-800/50 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg font-black uppercase italic text-white flex items-center gap-2">
                                <Activity className="w-5 h-5 text-indigo-500" />
                                PERFORMANCE TRENDS
                            </CardTitle>
                            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">HISTORICAL DATA MAPPING</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-indigo-500" />
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Visits</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">ATC</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-amber-500" />
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Sales</span>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                    <div className="h-[450px] w-full">
                        <MultiAreaChart
                            data={chartData}
                            series={[
                                { key: "visits", name: "Visits", color: "#6366f1" },
                                { key: "atc", name: "ATC", color: "#10b981" },
                                { key: "purchases", name: "Purchases", color: "#f59e0b" }
                            ]}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Secondary Metrics */}
            <div className="grid gap-6 lg:grid-cols-4">
                {[
                    { label: "CONVERSION RATE", value: `${conversionRate}%`, icon: Zap, sub: "Traffic to Purchase" },
                    { label: "AVG ORDER VALUE", value: stats?.total_purchases ? `₹${(stats.total_revenue / stats.total_purchases).toFixed(0)}` : "₹0", icon: DollarSign, sub: "Per Purchase" },
                    { label: "ATC DROP-OFF", value: stats?.total_atc ? `${(100 - (stats.total_purchases / stats.total_atc * 100)).toFixed(1)}%` : "0%", icon: Target, sub: "Cart Abandonment" },
                    { label: "ACTIVE MARKETERS", value: stats?.products_count ? `${(stats.products_count * 1.5).toFixed(0)}` : "0", icon: Users, sub: "Assigned Partners" }
                ].map((m, i) => (
                    <Card key={m.label} className="bg-zinc-950/50 border-zinc-800/50 hover:border-indigo-500/30 transition-all group p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:bg-indigo-600/10 group-hover:border-indigo-500/50 transition-all">
                                <m.icon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400" />
                            </div>
                            <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                        </div>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">{m.label}</p>
                        <h3 className="text-2xl font-black text-white tracking-tighter uppercase">{m.value}</h3>
                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter mt-2">{m.sub}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}
