"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    AdvancedLineChart,
    AdvancedBarChart,
    AdvancedAreaChart,
    AdvancedPieChart,
    AdvancedDonutChart
} from "@/components/analytics/AnalyticsCharts";
import { BarChart3, TrendingUp, Users, Package, Map, Globe } from "lucide-react";

const platformGrowth = [
    { name: "Jan", val: 50 },
    { name: "Feb", val: 80 },
    { name: "Mar", val: 150 },
    { name: "Apr", val: 280 },
    { name: "May", val: 420 },
    { name: "Jun", val: 650 },
];

const geoData = [
    { name: "North America", value: 45 },
    { name: "Europe", value: 30 },
    { name: "Asia", value: 20 },
    { name: "Others", value: 5 },
];

export default function AdminPlatformAnalytics() {
    return (
        <DashboardLayout role="ADMIN">
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-white italic">Platform Growth</h1>
                    <p className="text-zinc-500 text-sm">Global ecosystem expansion and geographic distribution.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-indigo-400" />
                                Total Active Users (Cumulative)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedLineChart data={platformGrowth} dataKey="val" color="#6366f1" />
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <Globe className="w-4 h-4 text-emerald-400" />
                                Traffic by Region
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedPieChart data={geoData} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
