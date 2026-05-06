"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const { user } = useAuth();
    const pathname = usePathname();

    const getPageTitle = () => {
        const parts = pathname.split("/").filter(Boolean);
        if (parts.length === 0) return "Dashboard";
        return parts[parts.length - 1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    };

    return (
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-40">
            <div>
                <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-widest">{getPageTitle()}</h2>
            </div>

            <div className="flex items-center gap-6">
                <button className="text-zinc-400 hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 h-2 w-2 bg-indigo-500 rounded-full border border-zinc-950"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-zinc-800">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">{user?.role}</p>
                    </div>
                    <Avatar className="h-9 w-9 border border-zinc-800 shadow-xl">
                        <AvatarImage src={`https://avatar.iran.liara.run/username?username=${user?.name}`} />
                        <AvatarFallback className="bg-zinc-800 text-xs">{user?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </header>
    );
}
