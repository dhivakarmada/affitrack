"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        reset_token: "",
        new_password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await apiClient.post("/auth/reset-password", formData);
            toast.success("Password reset successfully! Please login.");
            router.push("/login");
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to reset password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
            <div className="w-full max-w-md space-y-8 bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                <div className="text-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                        Set New Password
                    </h1>
                    <p className="mt-2 text-zinc-400">Enter your reset token and your new password</p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-zinc-300 ml-1">Reset Token</label>
                            <input
                                type="text"
                                required
                                className="mt-1 block w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-mono text-sm"
                                placeholder="Paste token here"
                                value={formData.reset_token}
                                onChange={(e) => setFormData({ ...formData, reset_token: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-zinc-300 ml-1">New Password</label>
                            <input
                                type="password"
                                required
                                className="mt-1 block w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                                placeholder="••••••••"
                                value={formData.new_password}
                                onChange={(e) => setFormData({ ...formData, new_password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Updating password..." : "Reset Password"}
                    </button>
                </form>
            </div>
        </div>
    );
}
