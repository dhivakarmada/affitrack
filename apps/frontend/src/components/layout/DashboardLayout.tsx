"use client";

import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import ProtectedRoute from "../ProtectedRoute";

export default function DashboardLayout({
    children,
    role
}: {
    children: React.ReactNode;
    role?: "SELLER" | "MARKETER" | "ADMIN";
}) {
    return (
        <ProtectedRoute allowedRoles={role ? [role] : undefined}>
            <div className="flex bg-zinc-950 text-zinc-100 min-h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col min-w-0">
                    <Navbar />
                    <main className="p-8 overflow-y-auto">
                        <div className="max-w-7xl mx-auto space-y-8">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
