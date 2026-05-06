"use client";

import React, { useEffect, useState } from "react";
import {
    Users,
    Search,
    Filter,
    MoreVertical,
    ShieldCheck,
    ShieldAlert,
    UserPlus,
    Trash2,
    Ban
} from "lucide-react";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

type User = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    createdAt: string;
    salesCount: number;
    _count: { products: number; affiliateLinks: number };
};

export default function UsersManagement() {
    const [role, setRole] = useState<"seller" | "marketer">("seller");
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const endpoint = role === "seller" ? "/admin/users/sellers" : "/admin/users/marketers";
            const response = await apiClient.get(endpoint);
            setUsers(response.data.data);
        } catch (error) {
            toast.error("Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [role]);

    const toggleStatus = async (user: User) => {
        const newStatus = user.status === "active" ? "blocked" : "active";
        try {
            await apiClient.patch(`/admin/users/${user.id}/status`, { status: newStatus });
            toast.success(`User ${newStatus === "blocked" ? "suspended" : "activated"}`);
            fetchUsers();
        } catch (error) {
            toast.error("Action failed");
        }
    };

    const deleteUser = async (id: string) => {
        if (!confirm("Are you sure? This is irreversible.")) return;
        try {
            await apiClient.delete(`/admin/users/${id}`);
            toast.success("User deleted");
            fetchUsers();
        } catch (error) {
            toast.error("Deletion failed");
        }
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold font-display">User Management</h2>
                    <p className="text-zinc-500">Maintain full control over Sellers and Marketers</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all text-sm font-medium">
                    <UserPlus size={18} />
                    Create New {role === "seller" ? "Seller" : "Marketer"}
                </button>
            </div>

            {/* Tabs & Search */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 flex">
                    <button
                        onClick={() => setRole("seller")}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${role === "seller" ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}
                    >
                        Sellers
                    </button>
                    <button
                        onClick={() => setRole("marketer")}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${role === "marketer" ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}
                    >
                        Marketers
                    </button>
                </div>

                <div className="relative w-full md:w-80">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input
                        type="text"
                        placeholder={`Search ${role}s...`}
                        className="w-full bg-zinc-900/30 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800 bg-zinc-800/20 text-xs uppercase tracking-wider text-zinc-500 font-bold">
                            <th className="px-6 py-4 font-bold">User</th>
                            <th className="px-6 py-4 font-bold">Stats</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                            <th className="px-6 py-4 font-bold">Joined</th>
                            <th className="px-6 py-4 text-right font-bold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                        {loading ? (
                            <tr><td colSpan={5} className="text-center py-20 text-zinc-500 animate-pulse">Loading users...</td></tr>
                        ) : filteredUsers.length === 0 ? (
                            <tr><td colSpan={5} className="text-center py-20 text-zinc-500">No {role}s found</td></tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="group hover:bg-zinc-800/10 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-zinc-300">
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-zinc-100">{user.name}</p>
                                                <p className="text-xs text-zinc-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-xs">
                                            {role === "seller" ? (
                                                <p className="text-zinc-400"><span className="text-zinc-100 font-bold">{user._count.products}</span> Products</p>
                                            ) : (
                                                <div>
                                                    <p className="text-zinc-400"><span className="text-zinc-100 font-bold">{user.salesCount}</span> Sales</p>
                                                    <p className="text-zinc-500">{user._count.affiliateLinks} Links</p>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${user.status === "active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-zinc-500">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => toggleStatus(user)}
                                                className={`p-2 rounded-lg border transition-all ${user.status === "active" ? "hover:bg-red-500/10 border-zinc-800 hover:border-red-500/20 text-zinc-500 hover:text-red-400" : "hover:bg-emerald-500/10 border-zinc-800 hover:border-emerald-500/20 text-zinc-500 hover:text-emerald-400"
                                                    }`}
                                                title={user.status === "active" ? "Suspend" : "Activate"}
                                            >
                                                {user.status === "active" ? <Ban size={16} /> : <ShieldCheck size={16} />}
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user.id)}
                                                className="p-2 border border-zinc-800 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-100 transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                            <button className="p-2 border border-zinc-800 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-100 transition-all">
                                                <MoreVertical size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
