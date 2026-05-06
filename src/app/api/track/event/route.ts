import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    try {
        const { type, productId, value } = await req.json();

        if (!type || !productId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const cookieStore = cookies();
        const marketerId = cookieStore.get("affi_marketer_id")?.value;
        const affiliateLinkId = cookieStore.get("affi_link_id")?.value;

        if (!marketerId) {
            // Direct purchase or unattributed event
            return NextResponse.json({ message: "Event logged without attribution" });
        }

        const event = await prisma.event.create({
            data: {
                type,
                marketerId,
                productId,
                affiliateLinkId,
                value: value || null,
                ip: req.headers.get("x-forwarded-for") || "unknown",
                userAgent: req.headers.get("user-agent") || "unknown",
            },
        });

        // If PURCHASE, trigger commission engine
        if (type === "PURCHASE" && value) {
            await calculateCommission(event);
        }

        return NextResponse.json({ message: "Event tracked", eventId: event.id });
    } catch (error) {
        console.error("Event tracking error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

async function calculateCommission(event: any) {
    const product = await prisma.product.findUnique({
        where: { id: event.productId },
    });

    if (!product) return;

    // Rule-based priority logic (simplified here)
    const commissionRate = product.commissionRate || 10;
    const amount = (event.value * commissionRate) / 100;

    await prisma.commission.create({
        data: {
            eventId: event.id,
            marketerId: event.marketerId,
            sellerId: product.sellerId,
            amount,
            status: "PENDING",
        },
    });
}
