"use client";

import React from "react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    Legend
} from "recharts";

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

interface ChartProps {
    data: any[];
    dataKey: string;
    categoryKey?: string;
    height?: number;
    color?: string;
}

export const AdvancedLineChart = ({ data, dataKey, categoryKey = "name", height = 300, color = "#6366f1" }: ChartProps) => (
    <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey={categoryKey} stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip
                contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }}
                itemStyle={{ color: color }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ fill: color, r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
        </LineChart>
    </ResponsiveContainer>
);

export const AdvancedBarChart = ({ data, dataKey, categoryKey = "name", height = 300, color = "#6366f1" }: ChartProps) => (
    <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey={categoryKey} stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }} />
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
    </ResponsiveContainer>
);

export const AdvancedAreaChart = ({ data, dataKey, categoryKey = "name", height = 300, color = "#6366f1" }: ChartProps) => (
    <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
            <defs>
                <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey={categoryKey} stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }} />
            <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} fillOpacity={1} fill={`url(#color${dataKey})`} />
        </AreaChart>
    </ResponsiveContainer>
);

export const AdvancedPieChart = ({ data, height = 300 }: { data: any[], height?: number }) => (
    <ResponsiveContainer width="100%" height={height}>
        <PieChart>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
    </ResponsiveContainer>
);

export const DonutChart = ({ data, height = 300 }: { data: any[], height?: number }) => (
    <ResponsiveContainer width="100%" height={height}>
        <PieChart>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
    </ResponsiveContainer>
);
export const MultiAreaChart = ({ data, series, categoryKey = "name", height = 300 }: { data: any[], series: { key: string, name: string, color: string }[], categoryKey?: string, height?: number }) => (
    <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
            <defs>
                {series.map(s => (
                    <linearGradient key={s.key} id={`color${s.key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={s.color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                    </linearGradient>
                ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey={categoryKey} stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: '8px' }} />
            <Legend verticalAlign="top" align="right" />
            {series.map(s => (
                <Area key={s.key} name={s.name} type="monotone" dataKey={s.key} stroke={s.color} strokeWidth={3} fillOpacity={1} fill={`url(#color${s.key})`} />
            ))}
        </AreaChart>
    </ResponsiveContainer>
);
