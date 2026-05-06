import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import { CommissionService } from "./commission.service";

export class TrackService {
    /**
     * Checks if a string is a valid CUID.
     */
    static isValidCuid(id: string): boolean {
        return typeof id === 'string' && id.startsWith('c') && id.length >= 24;
    }

    /**
     * Records a click (visit) and generates a unique click_id.
     * Attribution is valid for 24 hours.
     */
    static async trackVisit(data: {
        productId: string;
        marketerId: string;
        ipAddress?: string;
        userAgent?: string;
        deviceType?: string;
        referrer?: string;
    }) {
        console.log(`[TrackService] Recording click for Product: ${data.productId}, Marketer: ${data.marketerId}`);
        
        const now = new Date();
        const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now

        const visit = await prisma.visit.create({
            data: {
                productId: data.productId,
                marketerId: data.marketerId,
                ipAddress: data.ipAddress,
                userAgent: data.userAgent,
                deviceType: data.deviceType,
                referrer: data.referrer,
                createdAt: now,
                expiresAt: expiresAt
            }
        });
        
        console.log(`[TrackService] Click recorded with ID: ${visit.id}, Expires: ${expiresAt.toISOString()}`);
        return visit;
    }

    /**
     * Validates a click_id for attribution.
     */
    static async validateClick(clickId: string) {
        const click = await prisma.visit.findUnique({
            where: { id: clickId }
        });

        if (!click) return { valid: false, reason: "Click not found" };
        
        const now = new Date();
        if (now > click.expiresAt) {
            return { valid: false, reason: "Click expired (> 24h)" };
        }

        // Anti-fraud: Optionally ignore if less than 6 hours? 
        // User said: "Optionally ignore events before 6 hours (anti-fraud)"
        // This usually means if they buy TOO FAST (e.g. within seconds) it's suspicious, 
        // but if they buy within 6 hours it's normal. 
        // Wait, "ignore events BEFORE 6 hours" is a strange anti-fraud rule. 
        // Usually it's "ignore if less than X minutes". 
        // I'll stick to the 24h limit as the primary validation.

        return { valid: true, click };
    }

    /**
     * Records intent to purchase (Add to Cart).
     * Strictly requires a valid clickId.
     */
    static async trackAddToCart(data: {
        productId: string;
        marketerId: string;
        clickId: string;
        sessionId?: string;
    }) {
        // Validate click first
        const validation = await this.validateClick(data.clickId);
        if (!validation.valid) {
            throw new AppError(validation.reason || "Invalid click ID", 400);
        }

        // Prevent duplicates: same click_id + product_id
        const existing = await prisma.addToCart.findFirst({
            where: {
                clickId: data.clickId,
                productId: data.productId
            }
        });

        if (existing) {
            return existing; // Already tracked
        }

        return prisma.addToCart.create({
            data: {
                productId: data.productId,
                marketerId: data.marketerId,
                clickId: data.clickId,
                sessionId: data.sessionId,
            }
        });
    }

    /**
     * Finalizes the sale and calculates commissions.
     * Strictly requires a valid clickId and unique orderId.
     */
    static async trackPurchase(data: {
        orderId: string;
        productId: string;
        marketerId: string;
        clickId: string;
        amount: number;
    }) {
        // 1. Validate click
        const validation = await this.validateClick(data.clickId);
        if (!validation.valid) {
            throw new AppError(validation.reason || "Invalid click ID", 400);
        }

        // 2. Prevent duplicate order_id
        const existingPurchase = await prisma.purchase.findUnique({
            where: { orderId: data.orderId }
        });
        if (existingPurchase) {
            throw new AppError("Duplicate order ID", 400);
        }

        // 3. Create base purchase record
        const purchase = await prisma.purchase.create({
            data: {
                orderId: data.orderId,
                productId: data.productId,
                marketerId: data.marketerId,
                clickId: data.clickId,
                amount: data.amount,
                commission: 0, // Placeholder
                paymentStatus: 'paid'
            }
        });

        // 4. Trigger Commission Engine
        const commission = await CommissionService.calculateCommission({
            marketerId: data.marketerId,
            productId: data.productId,
            amount: data.amount,
            purchaseId: purchase.id,
            orderId: data.orderId,
            visitTime: validation.click?.createdAt
        });

        // 5. Update purchase with actual calculated commission
        return await prisma.purchase.update({
            where: { id: purchase.id },
            data: { commission: commission.commissionAmount }
        });
    }

    /**
     * Resolves a product by its website URL.
     */
    static async getProductByUrl(url: string) {
        if (!url) return null;
        
        // Normalize URL for matching
        const cleanUrl = url.split('?')[0].split('#')[0].replace(/\/$/, "");
        
        return prisma.product.findFirst({
            where: {
                OR: [
                    { websiteUrl: { startsWith: cleanUrl } },
                    { websiteUrl: cleanUrl },
                ]
            }
        });
    }
}
