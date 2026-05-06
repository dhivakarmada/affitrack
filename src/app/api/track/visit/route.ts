import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const code = searchParams.get("code");

        if (!code) {
            return NextResponse.json({ error: "Tracking code required" }, { status: 400 });
        }

        const affiliateLink = await prisma.affiliateLink.findUnique({
            where: { shortCode: code },
            include: { product: true },
        });

        if (!affiliateLink) {
            return NextResponse.json({ error: "Invalid tracking code" }, { status: 404 });
        }

        // IP and User-Agent for tracking/fraud
        const ip = req.headers.get("x-forwarded-for") || "unknown";
        const userAgent = req.headers.get("user-agent") || "unknown";
        const referrer = req.headers.get("referer") || "direct";

        // Log the visit event
        await prisma.event.create({
            data: {
                type: "VISIT",
                marketerId: affiliateLink.marketerId,
                productId: affiliateLink.productId,
                affiliateLinkId: affiliateLink.id,
                ip,
                userAgent,
                referrer,
            },
        });

        // Set persistence cookies (30 days)
        const cookieStore = cookies();
        cookieStore.set("affi_marketer_id", affiliateLink.marketerId, {
            maxAge: 30 * 24 * 60 * 60,
            path: "/",
        });
        cookieStore.set("affi_link_id", affiliateLink.id, {
            maxAge: 30 * 24 * 60 * 60,
            path: "/",
        });

        // Redirect to product page or landing
        // For now, redirecting to a placeholder product page
        return NextResponse.redirect(new URL(`/p/${affiliateLink.productId}`, req.url));
    } catch (error) {
        console.error("Tracking error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
