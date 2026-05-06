"use client";

import React, { useState } from "react";
import Link from "next/link";
import apiClient from "@/api/apiClient";
import { toast } from "react-hot-toast";

export default function ForgotPasswordPage() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await apiClient.post("/auth/forgot-password", { email });
            // In this demo, we expose the token
            const resetToken = response.data.data.resetToken;
            console.log("Reset Token:", resetToken);

            setSent(true);
            toast.success("Reset link generated!");
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to process request");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
            <div className="w-full max-w-md space-y-8 bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                <div className="text-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                        Recover Access
                    </h1>
                    <p className="mt-2 text-zinc-400">
                        {sent
                            ? "Check your email (or logs) for the reset link"
                            : "Enter your email to receive a password reset link"}
                    </p>
                </div>

                {!sent ? (
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-sm font-medium text-zinc-300 ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                className="mt-1 block w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Processing..." : "Send Reset Link"}
                        </button>
                    </form>
                ) : (
                    <div className="mt-8 text-center space-y-4">
                        <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                            <p className="text-purple-400 text-sm">
                                Reset token has been generated. Since this is a restricted environment, please check the console or API response for the reset link.
                            </p>
                        </div>
                        <Link
                            href="/reset-password"
                            className="block w-full py-3 px-4 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl transition-all"
                        >
                            Go to Reset Page
                        </Link>
                    </div>
                )}

                <div className="text-center">
                    <Link href="/login" className="text-sm text-zinc-500 hover:text-purple-400 transition-colors">
                        Back to login
                    </Link>
                </div>
            </div>
        </div>
    );
}
