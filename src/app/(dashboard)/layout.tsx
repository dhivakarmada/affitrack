"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    Link as LinkIcon,
    BarChart3,
    Settings,
    LogOut,
    Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sidebarData = {
    marketer: [
        { title: "Dashboard", href: "/marketer/dashboard", icon: LayoutDashboard },
        { title: "Products", href: "/marketer/products", icon: Package },
        { title: "Analytics", href: "/marketer/analytics", icon: BarChart3 },
        { title: "Settings", href: "/marketer/settings", icon: Settings },
    ],
    seller: [
        { title: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
        { title: "Products", href: "/seller/products", icon: Package },
        { title: "Marketers", href: "/seller/marketers", icon: Users },
        { title: "Analytics", href: "/seller/analytics", icon: BarChart3 },
        { title: "Settings", href: "/seller/settings", icon: Settings },
    ],
    admin: [
        { title: "Admin Panel", href: "/admin/dashboard", icon: LayoutDashboard },
        { title: "Users", href: "/admin/users", icon: Users },
        { title: "Platform Tools", href: "/admin/settings", icon: Settings },
    ]
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const role = pathname.split("/")[1] as "marketer" | "seller" | "admin";
    const items = sidebarData[role] || sidebarData.marketer;

    return (
        <div className="flex h-screen bg-zinc-950 text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-zinc-800 flex flex-col">
                <div className="p-6">
                    <h1 className="text-xl font-bold tracking-tight text-white uppercase italic">
                        Affi<span className="text-indigo-500">Track</span>
                    </h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                pathname === item.href
                                    ? "bg-indigo-600/10 text-indigo-400 border border-indigo-600/20"
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.title}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-zinc-800">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-zinc-400 hover:text-red-400 hover:bg-red-400/5">
                        <LogOut className="w-4 h-4" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-zinc-950">
                <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 sticky top-0 bg-zinc-950/80 backdrop-blur-md z-10">
                    <h2 className="text-sm font-medium text-zinc-400 capitalize">
                        {pathname.split("/").slice(1).join(" / ")}
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-zinc-500 uppercase">{role}</p>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
