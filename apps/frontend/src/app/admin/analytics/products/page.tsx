"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdvancedAreaChart, AdvancedPieChart } from "@/components/analytics/AnalyticsCharts";
import { Package, TrendingUp } from "lucide-react";

export default function AdminProductAnalytics() {
    return (
        <DashboardLayout role="ADMIN">
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-white italic">Product Insights</h1>
                    <p className="text-zinc-500 text-sm">Market demand and individual product performance across the platform.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-emerald-400" />
                                Total Product Sales Velocity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedAreaChart data={[
                                { name: "Day 1", val: 200 },
                                { name: "Day 2", val: 450 },
                                { name: "Day 3", val: 320 },
                                { name: "Day 4", val: 680 },
                            ]} dataKey="val" color="#10b981" />
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <Package className="w-4 h-4 text-indigo-400" />
                                Sales Contribution by Product Type
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedPieChart data={[
                                { name: "Electronics", value: 45 },
                                { name: "Clothing", value: 35 },
                                { name: "Accessories", value: 20 },
                            ]} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
