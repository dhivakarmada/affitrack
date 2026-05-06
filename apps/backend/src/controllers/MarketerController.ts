import { Response } from "express";
import prisma from "../config/db";
import { AuthRequest } from "../middleware/auth.middleware";

export class MarketerController {
    static async getDashboard(req: AuthRequest, res: Response) {
        try {
            const marketerId = req.user!.id;

            const [visits, atc, purchases] = await Promise.all([
                prisma.visit.count({ where: { marketerId } }),
                prisma.addToCart.count({ where: { marketerId } }),
                prisma.purchase.findMany({ where: { marketerId } }),
            ]);

            const totalEarnings = purchases.reduce((sum, p) => sum + p.commission, 0);

            res.json({
                totalVisits: visits,
                totalATC: atc,
                totalPurchases: purchases.length,
                totalEarnings,
            });
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch marketer dashboard" });
        }
    }

    static async getMyProducts(req: AuthRequest, res: Response) {
        try {
            const marketerId = req.user!.id;

            const links = await prisma.affiliateLink.findMany({
                where: { marketerId },
                include: { product: true },
            });

            res.json(links.map((l) => l.product));
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch products" });
        }
    }

    static async getProductAnalytics(req: AuthRequest, res: Response) {
        try {
            const { id: productId } = req.params;
            const marketerId = req.user!.id;

            const [visits, atc, purchases] = await Promise.all([
                prisma.visit.count({ where: { marketerId, productId } }),
                prisma.addToCart.count({ where: { marketerId, productId } }),
                prisma.purchase.findMany({ where: { marketerId, productId } }),
            ]);

            res.json({
                productId,
                visits,
                atc,
                purchases: purchases.length,
                earnings: purchases.reduce((sum, p) => sum + p.commission, 0),
            });
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch product analytics" });
        }
    }
}
