"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users,
    Package,
    BarChart3,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Activity
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { name: "Product A", visits: 4000, sales: 240 },
    { name: "Product B", visits: 3000, sales: 139 },
    { name: "Product C", visits: 2000, sales: 980 },
    { name: "Product D", visits: 2780, sales: 390 },
    { name: "Product E", visits: 1890, sales: 480 },
];

const stats = [
    { title: "Active Marketers", value: "48", icon: Users, trend: "+4", positive: true },
    { title: "Total Products", value: "12", icon: Package, trend: "0", positive: true },
    { title: "Net Revenue", value: "$42,600", icon: BarChart3, trend: "+18%", positive: true },
    { title: "Visits Today", value: "12,403", icon: Activity, trend: "-5%", positive: false },
];

export default function SellerDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Seller Overview</h1>
                <p className="text-zinc-400">Manage your products and track marketer performance.</p>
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
                                <span className="text-zinc-500 ml-1">since yesterday</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-zinc-900 border-zinc-800">
                    <CardHeader>
                        <CardTitle>Sales by Product</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                    <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: "#27272a" }}
                                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", color: "#fff" }}
                                    />
                                    <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-zinc-900 border-zinc-800">
                    <CardHeader>
                        <CardTitle>Top Marketers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[
                                { name: "Alex Rivers", sales: 84, revenue: "$12,400" },
                                { name: "Sarah Smith", sales: 62, revenue: "$9,200" },
                                { name: "Mike Johnson", sales: 45, revenue: "$6,750" },
                                { name: "Jessica Lee", sales: 31, revenue: "$4,650" },
                            ].map((marketer) => (
                                <div key={marketer.name} className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold">
                                        {marketer.name.split(" ").map(n => n[0]).join("")}
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <p className="text-sm font-medium">{marketer.name}</p>
                                        <p className="text-xs text-zinc-500">{marketer.sales} sales generated</p>
                                    </div>
                                    <div className="text-sm font-bold">{marketer.revenue}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
