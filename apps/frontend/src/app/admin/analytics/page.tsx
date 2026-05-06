"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ResponsiveContainer,
    AreaChart, Area,
    BarChart, Bar,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";
import { BarChart3, TrendingUp, Users, Package, Activity, Eye } from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function AdminAnalytics() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await apiClient.get("/admin/analytics/platform");
                setData(res.data.data);
            } catch (error) {
                toast.error("Failed to load analytics");
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-80 bg-zinc-900/50 rounded-2xl animate-pulse border border-zinc-800/30" />
                    ))}
                </div>
            </div>
        );
    }

    const funnelData = [
        { name: "Visits", value: data?.stats?.totalVisits || 0, fill: "#6366f1" },
        { name: "Purchases", value: data?.stats?.totalPurchases || 0, fill: "#10b981" },
    ];

    const revenueData = [
        { name: "Total Revenue", value: data?.stats?.totalRevenue || 0 },
        { name: "Commission Paid", value: data?.stats?.commissionPaid || 0 },
        { name: "Pending Payouts", value: data?.stats?.pendingPayouts || 0 },
    ];

    const deviceData = data?.devices?.map((d: any) => ({
        name: d.type || "Unknown",
        value: d.count,
    })) || [];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black text-white italic uppercase tracking-tight">Platform Analytics</h1>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Deep-dive into platform-wide performance metrics</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Visits", val: data?.stats?.totalVisits || 0, icon: Eye, color: "text-cyan-400" },
                    { label: "Total Purchases", val: data?.stats?.totalPurchases || 0, icon: TrendingUp, color: "text-emerald-400" },
                    { label: "Conversion Rate", val: `${data?.stats?.totalVisits ? ((data.stats.totalPurchases / data.stats.totalVisits) * 100).toFixed(2) : 0}%`, icon: Activity, color: "text-amber-400" },
                    { label: "Revenue", val: `₹${(data?.stats?.totalRevenue || 0).toLocaleString()}`, icon: BarChart3, color: "text-indigo-400" },
                ].map((m) => (
                    <Card key={m.label} className="bg-zinc-900/40 border-zinc-800/50 p-5">
                        <div className="flex items-center gap-3 mb-2">
                            <m.icon className={`w-4 h-4 ${m.color}`} />
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{m.label}</span>
                        </div>
                        <p className="text-2xl font-black text-white">{m.val}</p>
                    </Card>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Conversion Funnel */}
                <Card className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-zinc-300">
                            <TrendingUp className="w-4 h-4 text-indigo-400" />
                            Visits vs Purchases
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={funnelData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} />
                                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: 12 }} />
                                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                                    {funnelData.map((entry, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Revenue Breakdown */}
                <Card className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-zinc-300">
                            <BarChart3 className="w-4 h-4 text-emerald-400" />
                            Revenue Distribution
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={revenueData} cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={4} dataKey="value">
                                    {revenueData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: 12 }} />
                                <Legend wrapperStyle={{ fontSize: 11, color: '#a1a1aa' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Device Distribution */}
                <Card className="bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold flex items-center gap-2 text-zinc-300">
                            <Package className="w-4 h-4 text-purple-400" />
                            Device Type Distribution
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {deviceData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={deviceData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                    <XAxis type="number" tick={{ fill: '#71717a', fontSize: 12 }} />
                                    <YAxis type="category" dataKey="name" tick={{ fill: '#71717a', fontSize: 12 }} width={100} />
                                    <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: 12 }} />
                                    <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-40 flex items-center justify-center text-zinc-600 font-medium">
                                No device data available yet.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
