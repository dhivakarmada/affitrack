"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Package,
    Users,
    BarChart3,
    Settings,
    LogOut,
    MousePointer2,
    DollarSign,
    ShieldAlert,
    ScrollText,
    Wallet
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "../ui/button";

const menuItems = {
    ADMIN: [
        { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        { title: "Sellers", href: "/admin/users/sellers", icon: Users },
        { title: "Marketers", href: "/admin/users/marketers", icon: Users },
        { title: "Products", href: "/admin/products", icon: Package },
        { title: "Commissions", href: "/admin/commissions", icon: DollarSign },
        { title: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { title: "Logs", href: "/admin/logs", icon: ScrollText },
        { title: "Fraud Monitor", href: "/admin/fraud", icon: ShieldAlert },
        { title: "Settings", href: "/admin/settings", icon: Settings },
    ],
    SELLER: [
        { title: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
        { title: "Products", href: "/seller/products", icon: Package },
        { title: "Marketers", href: "/seller/marketers", icon: Users },
        { title: "Affiliate Links", href: "/seller/links", icon: MousePointer2 },
        { title: "Payment Requests", href: "/seller/payment-requests", icon: Wallet },
        { title: "Analytics", href: "/seller/analytics", icon: BarChart3 },
        { title: "Settings", href: "/seller/settings", icon: Settings },
    ],
    MARKETER: [
        { title: "Dashboard", href: "/marketer/dashboard", icon: LayoutDashboard },
        { title: "Products", href: "/marketer/products", icon: MousePointer2 },
        { title: "Earnings", href: "/marketer/commissions", icon: DollarSign },
        { title: "Analytics", href: "/marketer/analytics", icon: BarChart3 },
        { title: "Settings", href: "/marketer/settings", icon: Settings },
    ],
};

export default function Sidebar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    if (!user) return null;
    const roleKey = (user.role || "").toUpperCase();
    const items = menuItems[roleKey as keyof typeof menuItems] || [];

    return (
        <aside className="w-64 border-r border-zinc-800 flex flex-col bg-zinc-900/10 backdrop-blur-xl h-screen sticky top-0">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tighter text-white italic flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-sm not-italic shadow-lg shadow-indigo-500/20">
                        A
                    </div>
                    Affi<span className="text-indigo-400">Track</span>
                </h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {items.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                            pathname === item.href
                                ? "bg-indigo-600/10 text-indigo-400 border border-indigo-600/20"
                                : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                        )}
                    >
                        <item.icon className={cn(
                            "w-5 h-5 transition-colors",
                            pathname === item.href ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
                        )} />
                        {item.title}
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-zinc-800">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-zinc-400 hover:text-rose-400 hover:bg-rose-400/5 rounded-xl"
                    onClick={logout}
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </Button>
            </div>
        </aside>
    );
}
