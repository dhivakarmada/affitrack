"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    TrendingUp,
    MousePointer2,
    ShoppingCart,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from "recharts";

const data = [
    { name: "Mon", clicks: 400, sales: 24, commission: 240 },
    { name: "Tue", clicks: 300, sales: 13, commission: 130 },
    { name: "Wed", clicks: 200, sales: 98, commission: 980 },
    { name: "Thu", clicks: 278, sales: 39, commission: 390 },
    { name: "Fri", clicks: 189, sales: 48, commission: 480 },
    { name: "Sat", clicks: 239, sales: 38, commission: 380 },
    { name: "Sun", clicks: 349, sales: 43, commission: 430 },
];

const stats = [
    { title: "Total Clicks", value: "2,345", icon: MousePointer2, trend: "+12.5%", positive: true },
    { title: "Purchases", value: "156", icon: ShoppingCart, trend: "+8.2%", positive: true },
    { title: "Conversion Rate", value: "6.65%", icon: TrendingUp, trend: "+1.2%", positive: true },
    { title: "Total Earnings", value: "$1,240.00", icon: DollarSign, trend: "-2.4%", positive: false },
];

export default function MarketerDashboard() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back, Marketer</h1>
                    <p className="text-zinc-400">Here's what's happening with your affiliate performance today.</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-zinc-900 border-zinc-800">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-zinc-400">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-zinc-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="flex items-center text-xs mt-1">
                                {stat.positive ? (
                                    <span className="text-emerald-500 flex items-center">
                                        <ArrowUpRight className="h-3 w-3 mr-1" /> {stat.trend}
                                    </span>
                                ) : (
                                    <span className="text-rose-500 flex items-center">
                                        <ArrowDownRight className="h-3 w-3 mr-1" /> {stat.trend}
                                    </span>
                                )}
                                <span className="text-zinc-500 ml-1">from last month</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-zinc-900 border-zinc-800">
                    <CardHeader>
                        <CardTitle>Commission Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                    <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", color: "#fff" }}
                                        itemStyle={{ color: "#6366f1" }}
                                    />
                                    <Area type="monotone" dataKey="commission" stroke="#6366f1" fillOpacity={1} fill="url(#colorComm)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-zinc-900 border-zinc-800">
                    <CardHeader>
                        <CardTitle>Top Products</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center">
                                    <div className="h-9 w-9 rounded bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                                        <Package className="h-4 w-4 text-indigo-400" />
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">Luxury Watch X-{i}</p>
                                        <p className="text-sm text-zinc-500">12 sales today</p>
                                    </div>
                                    <div className="ml-auto font-medium text-emerald-500">+$120.00</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
