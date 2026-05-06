"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [role, setRole] = useState("MARKETER");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post("/api/auth/register", { email, password, name, role });
            toast.success("Account created! Please login.");
            router.push("/login");
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
            <Card className="w-full max-w-md bg-zinc-900 border-zinc-800">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight text-white uppercase italic">
                        Affi<span className="text-indigo-500">Track</span>
                    </CardTitle>
                    <CardDescription className="text-zinc-500">
                        Join the platform as a Seller or Marketer.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-zinc-400">Full Name</Label>
                            <Input
                                id="name"
                                placeholder="John Doe"
                                className="bg-zinc-800 border-zinc-700 text-white"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-zinc-400">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                className="bg-zinc-800 border-zinc-700 text-white"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" text-zinc-400>Password</Label>
                            <Input
                                id="password"
                                type="password"
                                className="bg-zinc-800 border-zinc-700 text-white"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-zinc-400">Join as</Label>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant={role === "MARKETER" ? "default" : "outline"}
                                    className={role === "MARKETER" ? "bg-indigo-600" : "border-zinc-700 text-zinc-400"}
                                    onClick={() => setRole("MARKETER")}
                                >
                                    Marketer
                                </Button>
                                <Button
                                    type="button"
                                    variant={role === "SELLER" ? "default" : "outline"}
                                    className={role === "SELLER" ? "bg-indigo-600" : "border-zinc-700 text-zinc-400"}
                                    onClick={() => setRole("SELLER")}
                                >
                                    Seller
                                </Button>
                            </div>
                        </div>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium" disabled={loading}>
                            {loading ? "Creating account..." : "Sign Up"}
                        </Button>
                    </form>
                    <div className="mt-4 text-center text-sm text-zinc-500">
                        Already have an account?{" "}
                        <Link href="/login" className="text-indigo-400 hover:underline">
                            Login here
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
