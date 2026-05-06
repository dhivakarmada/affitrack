"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users,
    Activity,
    ShoppingCart,
    DollarSign,
    ArrowUpRight,
    TrendingUp,
    BarChart3
} from "lucide-react";
import { AdvancedBarChart, MultiAreaChart } from "@/components/analytics/AnalyticsCharts";
import api from "@/lib/api";

export default function SellerDashboard() {
    const [stats, setStats] = useState<any>(null);
    const [chartData, setChartData] = useState<any[]>([]);
    const [marketerStats, setMarketerStats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [overviewRes, dataRes, marketerRes] = await Promise.all([
                    api.get("/seller/analytics/overview"),
                    api.get("/seller/analytics/data"),
                    api.get("/seller/analytics/marketer-stats")
                ]);

                setStats(overviewRes.data.data);
                setChartData(dataRes.data.data);
                setMarketerStats(marketerRes.data.data);
            } catch (error) {
                console.error("Failed to fetch seller dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const statCards = [
        { title: "Total Visits", value: stats?.total_visits || "0", icon: Activity, trend: "+12%" },
        { title: "Add-to-Carts", value: stats?.total_atc || "0", icon: ShoppingCart, trend: "+8%" },
        { title: "Total Purchases", value: stats?.total_purchases || "0", icon: TrendingUp, trend: "+5%" },
        { title: "Total Revenue", value: `₹${stats?.total_revenue?.toLocaleString() || "0"}`, icon: DollarSign, trend: "+18%" },
    ];

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Dashboard</h1>
                <p className="text-zinc-500 text-sm mt-1 font-medium">REAL-TIME PLATFORM PERFORMANCE INSIGHTS</p>
            </div>

            {/* Metric Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {statCards.map((stat, i) => (
                    <Card key={stat.title} className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl hover:border-indigo-500/30 transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <stat.icon className="h-20 w-20 text-white" />
                        </div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">{stat.title}</CardTitle>
                            <div className="h-8 w-8 rounded-lg bg-zinc-800 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-indigo-600/20">
                                <stat.icon className="h-4 w-4 text-zinc-400 group-hover:text-indigo-400" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div id={`stat-value-${stat.title.toLowerCase().replace(/\s+/g, '-')}`} className="text-3xl font-black tracking-tighter text-white">{stat.value}</div>
                            <div className="flex items-center text-[10px] mt-2 font-bold uppercase tracking-wider">
                                <span className="text-emerald-400 flex items-center mr-1">
                                    <ArrowUpRight className="h-3 w-3 mr-0.5" /> {stat.trend}
                                </span>
                                <span className="text-zinc-600">Growth</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid gap-8 lg:grid-cols-2">
                <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-6">
                    <CardHeader className="px-0 pt-0 pb-6">
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-white">
                            <div className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                            PRODUCT PERFORMANCE
                        </CardTitle>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">7-DAY VOLUME TRENDS</p>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                        <div className="h-[350px] w-full">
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

                <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl p-6">
                    <CardHeader className="px-0 pt-0 pb-6">
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-white">
                            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                            MARKETER PERFORMANCE
                        </CardTitle>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">TOP REVENUE CONTRIBUTORS</p>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                        <div className="h-[350px] w-full">
                            <AdvancedBarChart data={marketerStats.slice(0, 5)} dataKey="revenue" color="#10b981" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Marketers List */}
            <Card className="bg-zinc-950/50 border-zinc-800/50 backdrop-blur-xl">
                <CardHeader>
                    <CardTitle className="text-sm font-bold flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-indigo-400" />
                            TOP PERFORMING MARKETERS
                        </div>
                        <BarChart3 className="w-4 h-4 text-zinc-600" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {marketerStats.slice(0, 6).map((marketer, i) => (
                            <div key={marketer.id} className="flex items-center p-4 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-900/50 transition-all group">
                                <div className="h-10 w-10 rounded-xl bg-zinc-800 flex items-center justify-center font-bold text-xs border border-zinc-700 transition-colors group-hover:border-indigo-500/50 group-hover:bg-indigo-600/10">
                                    {marketer.name.split(" ").map((n: string) => n[0]).join("")}
                                </div>
                                <div className="ml-4 flex-1 min-w-0">
                                    <p className="text-xs font-bold truncate text-white uppercase tracking-tight">{marketer.name}</p>
                                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">{marketer.sales} SALES • {marketer.clicks} CLICKS</p>
                                </div>
                                <div className="text-sm font-black text-indigo-400 tracking-tighter">
                                    ₹{marketer.revenue?.toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
