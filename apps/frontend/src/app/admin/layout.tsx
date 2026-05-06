"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
    LayoutDashboard,
    Users,
    Package,
    DollarSign,
    ShieldAlert,
    Settings,
    LogOut,
    BarChart3,
    Link2,
    CreditCard,
    ScrollText,
    Zap
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Products", href: "/admin/products", icon: Package },
    { label: "Commissions", href: "/admin/commissions", icon: DollarSign },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
    { label: "Link Tracking", href: "/admin/tracking", icon: Link2 },
    { label: "Fraud Monitor", href: "/admin/fraud", icon: ShieldAlert },
    { label: "System Logs", href: "/admin/logs", icon: ScrollText },
    { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="w-64 bg-zinc-950 border-r border-zinc-800/50 flex flex-col fixed h-screen z-50">
                {/* Logo */}
                <div className="p-6 border-b border-zinc-800/50">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-white font-black text-lg tracking-tight leading-none">AffiTrack</h1>
                            <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest">Admin Console</p>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all group ${isActive
                                        ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20"
                                        : "text-zinc-500 hover:text-white hover:bg-zinc-900/50"
                                    }`}
                            >
                                <item.icon className={`w-4 h-4 ${isActive ? "text-indigo-400" : "text-zinc-600 group-hover:text-zinc-400"}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-zinc-800/50">
                    <button
                        onClick={() => logout()}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-rose-400 hover:bg-rose-500/5 w-full transition-all"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen bg-zinc-950 p-8">
                {children}
            </main>
        </div>
    );
}
