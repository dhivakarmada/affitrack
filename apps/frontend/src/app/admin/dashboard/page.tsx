"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users,
    Package,
    BarChart3,
    TrendingUp,
    Activity,
    ShoppingCart,
    DollarSign,
    AlertTriangle,
    Briefcase,
    Wallet,
    Eye,
    MousePointerClick
} from "lucide-react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell
} from "recharts";
import apiClient from "@/api/apiClient";

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await apiClient.get("/admin/analytics/overview");
                setStats(res.data.data);
            } catch (error) {
                console.error("Failed to fetch admin stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { title: "Total Sellers", value: stats?.totalSellers || 0, icon: Briefcase, color: "text-blue-400", bg: "bg-blue-500/10" },
        { title: "Total Marketers", value: stats?.totalMarketers || 0, icon: Users, color: "text-emerald-400", bg: "bg-emerald-500/10" },
        { title: "Total Products", value: stats?.totalProducts || 0, icon: Package, color: "text-purple-400", bg: "bg-purple-500/10" },
        { title: "Total Visits", value: stats?.totalVisits?.toLocaleString() || 0, icon: Eye, color: "text-cyan-400", bg: "bg-cyan-500/10" },
        { title: "Add-to-Carts", value: stats?.totalATC || 0, icon: ShoppingCart, color: "text-amber-400", bg: "bg-amber-500/10" },
        { title: "Total Purchases", value: stats?.totalPurchases || 0, icon: TrendingUp, color: "text-teal-400", bg: "bg-teal-500/10" },
        { title: "Total Revenue", value: `₹${(stats?.totalRevenue || 0).toLocaleString()}`, icon: DollarSign, color: "text-indigo-400", bg: "bg-indigo-500/10" },
        { title: "Commission Paid", value: `₹${(stats?.commissionPaid || 0).toLocaleString()}`, icon: Wallet, color: "text-green-400", bg: "bg-green-500/10" },
        { title: "Pending Payouts", value: `₹${(stats?.pendingPayouts || 0).toLocaleString()}`, icon: Activity, color: "text-orange-400", bg: "bg-orange-500/10" },
        { title: "Fraud Alerts", value: stats?.fraudAlerts || 0, icon: AlertTriangle, color: "text-rose-400", bg: "bg-rose-500/10" },
    ];

    const conversionData = [
        { name: "Visits", value: stats?.totalVisits || 0 },
        { name: "ATC", value: stats?.totalATC || 0 },
        { name: "Purchases", value: stats?.totalPurchases || 0 },
    ];

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="h-28 bg-zinc-900/50 rounded-2xl animate-pulse border border-zinc-800/30" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-white uppercase italic">
                    Command Center
                </h1>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">
                    Platform-wide intelligence • Real-time
                </p>
            </div>

            {/* 10 KPI Cards */}
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {statCards.map((stat) => (
                    <Card key={stat.title} className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm hover:border-zinc-700 transition-all group">
                        <CardContent className="p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className={`p-2 rounded-xl ${stat.bg}`}>
                                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                                </div>
                            </div>
                            <div
                                id={`stat-value-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-2xl font-black text-white tracking-tight"
                            >
                                {stat.value}
                            </div>
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">
                                {stat.title}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Conversion Funnel */}
                <Card className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-zinc-300">
                            <MousePointerClick className="w-4 h-4 text-indigo-400" />
                            Conversion Funnel
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={conversionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: 12 }}
                                    labelStyle={{ color: '#a1a1aa' }}
                                />
                                <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Revenue Distribution */}
                <Card className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-zinc-300">
                            <DollarSign className="w-4 h-4 text-emerald-400" />
                            Revenue Breakdown
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'Revenue', value: stats?.totalRevenue || 0 },
                                        { name: 'Commission Paid', value: stats?.commissionPaid || 0 },
                                        { name: 'Pending', value: stats?.pendingPayouts || 0 },
                                    ]}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={4}
                                    dataKey="value"
                                >
                                    {COLORS.slice(0, 3).map((color, index) => (
                                        <Cell key={`cell-${index}`} fill={color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: 12 }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Stats Footer */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-zinc-900/30 border border-zinc-800/30 rounded-2xl p-5">
                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Click → ATC Rate</p>
                    <p className="text-2xl font-black text-indigo-400 mt-1">
                        {stats?.totalVisits ? ((stats.totalATC / stats.totalVisits) * 100).toFixed(1) : 0}%
                    </p>
                </div>
                <div className="bg-zinc-900/30 border border-zinc-800/30 rounded-2xl p-5">
                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">ATC → Purchase Rate</p>
                    <p className="text-2xl font-black text-emerald-400 mt-1">
                        {stats?.totalATC ? ((stats.totalPurchases / stats.totalATC) * 100).toFixed(1) : 0}%
                    </p>
                </div>
                <div className="bg-zinc-900/30 border border-zinc-800/30 rounded-2xl p-5">
                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Overall CR</p>
                    <p className="text-2xl font-black text-amber-400 mt-1">
                        {stats?.totalVisits ? ((stats.totalPurchases / stats.totalVisits) * 100).toFixed(2) : 0}%
                    </p>
                </div>
            </div>
        </div>
    );
}
