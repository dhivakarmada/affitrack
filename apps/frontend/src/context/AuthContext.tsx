"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import apiClient from "../api/apiClient";
import Cookies from "js-cookie";

interface User {
    id: string;
    name: string;
    email: string;
    role: "seller" | "marketer" | "admin" | "SELLER" | "MARKETER" | "ADMIN";
    sellerId?: string;
    marketerId?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (data: { token: string; refresh_token: string; user: User }) => void;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const refreshUser = async () => {
        try {
            const res = await apiClient.get("/auth/me");
            const freshUser = res.data.data;
            setUser(freshUser);
            localStorage.setItem("user", JSON.stringify(freshUser));
        } catch (error) {
            console.error("Failed to refresh user data", error);
        }
    };

    useEffect(() => {
        const initAuth = async () => {
            const storedToken = localStorage.getItem("token");
            const storedUser = localStorage.getItem("user");

            if (storedToken && storedUser) {
                try {
                    const decoded: any = jwtDecode(storedToken);
                    const currentTime = Date.now() / 1000;

                    if (decoded.exp < currentTime) {
                        setToken(storedToken);
                        setUser(JSON.parse(storedUser));
                    } else {
                        setToken(storedToken);
                        setUser(JSON.parse(storedUser));
                    }
                    // Trigger a background refresh to get latest IDs
                    refreshUser();
                } catch (error) {
                    localStorage.clear();
                }
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = (data: { token: string; refresh_token: string; user: User }) => {
        setToken(data.token);
        setUser(data.user);
        const role = data.user.role.toLowerCase();
        localStorage.setItem("token", data.token);
        localStorage.setItem("refresh_token", data.refresh_token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const isProduction = window.location.protocol === "https:";
        Cookies.set("token", data.token, { expires: 7, secure: isProduction, sameSite: "lax" });
        Cookies.set("role", role, { expires: 7, secure: isProduction, sameSite: "lax" });

        const rolePath = role === "admin" ? "/admin" : `/${role}/dashboard`;
        router.push(rolePath);
    };

    const logout = async () => {
        try {
            const rt = localStorage.getItem("refresh_token");
            if (rt) {
                await apiClient.post("/auth/logout", { refresh_token: rt });
            }
        } catch (e) {
            console.error("Logout failed", e);
        } finally {
            setToken(null);
            setUser(null);
            localStorage.clear();
            Cookies.remove("token");
            Cookies.remove("role");
            router.push("/login");
        }
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, refreshUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
