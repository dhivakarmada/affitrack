import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function MarketerLayout({ children }: { children: React.ReactNode }) {
    return <DashboardLayout role="MARKETER">{children}</DashboardLayout>;
}
