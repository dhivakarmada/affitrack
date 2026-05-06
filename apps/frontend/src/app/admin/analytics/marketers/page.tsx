"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdvancedBarChart, AdvancedDonutChart } from "@/components/analytics/AnalyticsCharts";
import { Users, Filter } from "lucide-react";

export default function AdminMarketerAnalytics() {
    const chartData = [
        { name: "Alex", val: 520 },
        { name: "Sarah", val: 380 },
        { name: "Mike", val: 210 },
        { name: "Jessica", val: 140 },
    ];

    return (
        <DashboardLayout role="ADMIN">
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-white italic">Marketer Performance</h1>
                    <p className="text-zinc-500 text-sm">Ranking and distribution of marketer contributions.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <Users className="w-4 h-4 text-indigo-400" />
                                Conversions by Marketer
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedBarChart data={chartData} dataKey="val" color="#6366f1" />
                        </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold">Activity Distribution</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AdvancedDonutChart data={[
                                { name: 'Top 10%', value: 60 },
                                { name: 'Average', value: 30 },
                                { name: 'Low', value: 10 },
                            ]} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
