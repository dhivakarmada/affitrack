import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";

export class CommissionService {
    /**
     * Calculates the commission for a purchase based on priority rules.
     * Priority: Marketer > Product > Seller > Platform
     */
    static async calculateCommission(params: {
        marketerId: string;
        productId: string;
        amount: number;
        purchaseId: string;
        orderId: string;
        visitTime?: Date;
    }) {
        const { marketerId, productId, amount, purchaseId, orderId, visitTime } = params;

        // 1. Fetch related entities
        const marketer = await prisma.user.findUnique({ where: { id: marketerId } });
        const product = await prisma.product.findUnique({
            where: { id: productId },
            include: { seller: true }
        });

        if (!marketer || !product) {
            throw new AppError("Marketer or Product not found", 404);
        }

        // 2. Identify the base rate/amount
        let baseRate: number | null = null;
        let baseAmount: number | null = null;
        let appliedRule: string = "";

        if (marketer.customCommissionRate) {
            baseRate = Number(marketer.customCommissionRate);
            appliedRule = "marketer_specific";
        } else if (product.fixedCommissionAmount) {
            baseAmount = Number(product.fixedCommissionAmount);
            appliedRule = "product_fixed";
        } else if (product.productCommissionRate) {
            baseRate = Number(product.productCommissionRate);
            appliedRule = "product_percentage";
        } else if (product.seller.defaultCommissionRate) {
            baseRate = Number(product.seller.defaultCommissionRate);
            appliedRule = "seller_default";
        } else {
            baseRate = 0.10; // Platform default 10%
            appliedRule = "platform_default";
        }

        // 3. Apply Tier-based logic (if percentage based)
        let finalRate = baseRate;
        if (baseRate !== null) {
            const salesCount = marketer.salesCount || 0;
            if (salesCount >= 50) finalRate = Math.max(baseRate, 0.15); // Tier 3: 15%
            else if (salesCount >= 10) finalRate = Math.max(baseRate, 0.12); // Tier 2: 12%
        }

        // 4. Calculate final amount
        let commissionAmount = baseAmount !== null ? baseAmount : (amount * (finalRate ?? 0.10));
        let finalCommissionRate = baseRate !== null ? finalRate ?? 0.10 : null;
        let bonusAmount = 0;
        if (marketer.salesCount === 0) {
            bonusAmount = 50; // 50 INR/USD bonus for first sale
            commissionAmount += bonusAmount;
        }

        // 6. Fraud & Attribution Check (Time-based: 6-24h window)
        let isSuspicious = false;
        let fraudReason = null;
        if (visitTime) {
            const diffSeconds = (Date.now() - visitTime.getTime()) / 1000;
            const diffHours = diffSeconds / 3600;

            if (diffSeconds < 3) {
                isSuspicious = true;
                fraudReason = "Rapid conversion (< 3s after visit)";
            } else if (diffHours < 6) {
                // User requested: "Optionally ignore events before 6 hours (anti-fraud)"
                isSuspicious = true;
                fraudReason = "Early conversion (< 6h after visit)";
            } else if (diffHours > 24) {
                isSuspicious = true;
                fraudReason = "Attribution expired (> 24h after visit)";
            }
        }

        // 7. Save to Commission Table
        const commission = await prisma.commission.create({
            data: {
                marketerId,
                purchaseId,
                productId,
                orderId,
                amount,
                baseRate: baseRate ? baseRate : null,
                finalRate: finalRate ? finalRate : null,
                commissionAmount,
                bonusAmount,
                payoutStatus: "unpaid",
                isSuspicious,
                fraudReason
            }
        });

        // 8. Update marketer sales count
        await prisma.user.update({
            where: { id: marketerId },
            data: { salesCount: { increment: 1 } }
        });

        return commission;
    }

    static async getHistory(userId: string, role: string) {
        const where = role.toUpperCase() === "MARKETER" ? { marketerId: userId } : { purchase: { product: { sellerId: userId } } };
        return prisma.commission.findMany({
            where,
            include: {
                purchase: {
                    include: { product: true }
                }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async markAsPaid(ids: string[]) {
        return prisma.commission.updateMany({
            where: { id: { in: ids } },
            data: { payoutStatus: "paid" }
        });
    }
}
