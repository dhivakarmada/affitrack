"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push("/login");
            } else if (allowedRoles && !allowedRoles.map(r => r.toUpperCase()).includes((user.role || "").toUpperCase())) {
                const upperRole = (user.role || "").toUpperCase();
                if (upperRole === "ADMIN") router.push("/admin/dashboard");
                else if (upperRole === "SELLER") router.push("/seller/dashboard");
                else router.push("/marketer/dashboard");
            }
        }
    }, [user, loading, router, allowedRoles]);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-zinc-950">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            </div>
        );
    }

    if (!user) return null;

    return <>{children}</>;
}
