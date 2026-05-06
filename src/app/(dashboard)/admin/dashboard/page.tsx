"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ShieldAlert,
    Users,
    BarChart3,
    DollarSign,
    TrendingUp,
    AlertTriangle,
    ArrowUpRight
} from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { name: "Day 1", revenue: 4000, fraud: 240 },
    { name: "Day 2", revenue: 3000, fraud: 139 },
    { name: "Day 3", revenue: 2000, fraud: 980 },
    { name: "Day 4", revenue: 2780, fraud: 390 },
    { name: "Day 5", revenue: 4890, fraud: 480 },
    { name: "Day 6", revenue: 6390, fraud: 380 },
    { name: "Day 7", revenue: 5490, fraud: 430 },
];

const stats = [
    { title: "Total Users", value: "1,290", icon: Users, trend: "+12%" },
    { title: "Platform Revenue", value: "$124,500", icon: DollarSign, trend: "+24%" },
    { title: "Total Commissions Paid", value: "$84,200", icon: BarChart3, trend: "+18%" },
    { title: "Fraud Alerts", value: "3", icon: ShieldAlert, trend: "-2", negativeTrend: true },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Super Admin Dashboard</h1>
                <p className="text-zinc-400">Platform-wide performance and security overview.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-zinc-900 border-zinc-800">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-zinc-400">{stat.title}</CardTitle>
                            <stat.icon className={cn("h-4 w-4", stat.title === "Fraud Alerts" ? "text-amber-500" : "text-zinc-400")} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="flex items-center text-xs mt-1">
                                <span className={cn(stat.negativeTrend ? "text-emerald-500" : "text-indigo-500", "flex items-center")}>
                                    {stat.trend}
                                </span>
                                <span className="text-zinc-500 ml-1">vs last week</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-zinc-900 border-zinc-800">
                    <CardHeader>
                        <CardTitle>Revenue vs. Fraud Probability</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                    <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", color: "#fff" }}
                                    />
                                    <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={false} />
                                    <Line type="monotone" dataKey="fraud" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-zinc-900 border-zinc-800">
                    <CardHeader className="flex flex-row items-center">
                        <CardTitle>Recent Fraud Alerts</CardTitle>
                        <AlertTriangle className="h-4 w-4 ml-auto text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { type: "IP Multi-click", marketer: "user_89", risk: "HIGH" },
                                { type: "Rapid Purchase", marketer: "user_42", risk: "MEDIUM" },
                                { type: "VPN Detected", marketer: "user_12", risk: "LOW" },
                            ].map((alert) => (
                                <div key={alert.marketer} className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-800">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">{alert.type}</p>
                                        <p className="text-xs text-zinc-500">Marketer: {alert.marketer}</p>
                                    </div>
                                    <div className={cn(
                                        "px-2 py-1 rounded text-[10px] font-bold",
                                        alert.risk === "HIGH" ? "bg-rose-500/10 text-rose-500" :
                                            alert.risk === "MEDIUM" ? "bg-amber-500/10 text-amber-500" :
                                                "bg-emerald-500/10 text-emerald-500"
                                    )}>
                                        {alert.risk}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
