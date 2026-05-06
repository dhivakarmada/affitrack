import { Response } from "express";
import prisma from "../config/db";
import { AuthRequest } from "../middleware/auth.middleware";

export class SellerController {
    static async getDashboardOverview(req: AuthRequest, res: Response) {
        try {
            const sellerId = req.user!.id;

            // Aggregate data for the seller's products
            const products = await prisma.product.findMany({
                where: { sellerId },
                select: { id: true },
            });
            const productIds = products.map((p) => p.id);

            const [visits, atc, purchases] = await Promise.all([
                prisma.visit.count({ where: { productId: { in: productIds } } }),
                prisma.addToCart.count({ where: { productId: { in: productIds } } }),
                prisma.purchase.findMany({ where: { productId: { in: productIds } } }),
            ]);

            const totalRevenue = purchases.reduce((sum, p) => sum + p.amount, 0);

            res.json({
                totalVisits: visits,
                totalATC: atc,
                totalPurchases: purchases.length,
                totalRevenue,
            });
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch dashboard overview" });
        }
    }

    static async getMarketers(req: AuthRequest, res: Response) {
        try {
            const sellerId = req.user!.id;

            // Find all marketers who have interaction with this seller's products
            const products = await prisma.product.findMany({
                where: { sellerId },
                select: { id: true },
            });
            const productIds = products.map((p) => p.id);

            const affiliateLinks = await prisma.affiliateLink.findMany({
                where: { productId: { in: productIds } },
                include: { marketer: { select: { id: true, name: true, email: true } } },
            });

            // Get unique marketers
            const marketersMap = new Map();
            affiliateLinks.forEach((link) => {
                marketersMap.set(link.marketer.id, link.marketer);
            });

            res.json(Array.from(marketersMap.values()));
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch marketers" });
        }
    }

    static async getMarketerPerformance(req: AuthRequest, res: Response) {
        try {
            const { id: marketerId } = req.params;
            const sellerId = req.user!.id;

            const products = await prisma.product.findMany({
                where: { sellerId },
                select: { id: true },
            });
            const productIds = products.map((p) => p.id);

            const [visits, atc, purchases] = await Promise.all([
                prisma.visit.count({ where: { marketerId, productId: { in: productIds } } }),
                prisma.addToCart.count({ where: { marketerId, productId: { in: productIds } } }),
                prisma.purchase.findMany({ where: { marketerId, productId: { in: productIds } } }),
            ]);

            res.json({
                marketerId,
                visits,
                atc,
                purchases: purchases.length,
                revenue: purchases.reduce((sum, p) => sum + p.amount, 0),
            });
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch marketer performance" });
        }
    }
}
