"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    Users,
    Package,
    BarChart3,
    TrendingUp,
    DollarSign,
    ShieldAlert,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from "recharts";
import apiClient from "@/api/apiClient";

const MOCK_GRAPH = [
    { name: "Mon", visits: 4000, sales: 2400 },
    { name: "Tue", visits: 3000, sales: 1398 },
    { name: "Wed", visits: 2000, sales: 9800 },
    { name: "Thu", visits: 2780, sales: 3908 },
    { name: "Fri", visits: 1890, sales: 4800 },
    { name: "Sat", visits: 2390, sales: 3800 },
    { name: "Sun", visits: 3490, sales: 4300 },
];

const COLORS = ["#A855F7", "#6366F1", "#3B82F6", "#EC4899"];

export default function AdminDashboard() {
    const [analytics, setAnalytics] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await apiClient.get("/admin/analytics/platform");
                setAnalytics(response.data.data);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="animate-pulse space-y-8">
        <div className="grid grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-zinc-900 rounded-2xl"></div>)}
        </div>
        <div className="h-96 bg-zinc-900 rounded-2xl"></div>
    </div>;

    const stats = analytics?.stats || {};

    const CARDS = [
        { label: "Total Revenue", value: `$${stats.totalRevenue?.toLocaleString()}`, icon: DollarSign, color: "text-emerald-400", change: "+12.5%" },
        { label: "Commission Paid", value: `$${stats.commissionPaid?.toLocaleString()}`, icon: TrendingUp, color: "text-purple-400", change: "+8.2%" },
        { label: "Total Purchases", value: stats.totalPurchases, icon: BarChart3, color: "text-blue-400", change: "+14.1%" },
        { label: "Fraud Alerts", value: "0", icon: ShieldAlert, color: "text-red-400", change: "Stable" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold font-display">System Overview</h2>
                <p className="text-zinc-500">Real-time platform performance and user activity</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-4 gap-6">
                {CARDS.map((card, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm group hover:border-zinc-700 transition-all">
                        <div className="flex justify-between items-start">
                            <div className={`p-3 rounded-xl bg-zinc-800/50 ${card.color}`}>
                                <card.icon size={22} />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${card.change.startsWith("+") ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-800 text-zinc-400"
                                }`}>
                                {card.change}
                            </span>
                        </div>
                        <div className="mt-4">
                            <p className="text-sm text-zinc-500 font-medium">{card.label}</p>
                            <p className="text-3xl font-bold mt-1">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold text-lg">Platform Traffic vs Sales</h3>
                        <select className="bg-zinc-800 border-none rounded-lg px-3 py-1 text-xs text-zinc-400">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MOCK_GRAPH}>
                                <defs>
                                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "12px" }}
                                    itemStyle={{ color: "#e4e4e7" }}
                                />
                                <Area type="monotone" dataKey="visits" stroke="#A855F7" fillOpacity={1} fill="url(#colorVisits)" strokeWidth={3} />
                                <Area type="monotone" dataKey="sales" stroke="#6366F1" fillOpacity={0} strokeWidth={3} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
                    <h3 className="font-bold text-lg mb-8">Device Distribution</h3>
                    <div className="h-64 mb-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analytics?.devices || []}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="type" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis hide />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "12px" }}
                                />
                                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                    {(analytics?.devices || []).map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                        {(analytics?.devices || []).map((device: any, i: number) => (
                            <div key={i} className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                    <span className="text-sm text-zinc-400 capitalize">{device.type}</span>
                                </div>
                                <span className="text-sm font-medium">{device.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* User Overview */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Top Sellers</h3>
                        <Link href="/admin/users" className="text-xs text-purple-400 hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/30 border border-zinc-700/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-zinc-700"></div>
                                    <div>
                                        <p className="text-sm font-medium">Seller Name {i + 1}</p>
                                        <p className="text-xs text-zinc-500">24 Active Products</p>
                                    </div>
                                </div>
                                <p className="text-sm font-bold text-emerald-400">$12,450</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Top Marketers</h3>
                        <Link href="/admin/users" className="text-xs text-purple-400 hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/30 border border-zinc-700/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-zinc-700"></div>
                                    <div>
                                        <p className="text-sm font-medium">Marketer Name {i + 1}</p>
                                        <p className="text-xs text-zinc-500">Tier 3 • 150+ Sales</p>
                                    </div>
                                </div>
                                <p className="text-sm font-bold text-purple-400">$2,100 Earned</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
