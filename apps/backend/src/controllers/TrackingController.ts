import { Request, Response } from "express";
import prisma from "../config/db";
import { z } from "zod";

const ATC_Schema = z.object({
    marketer_id: z.string(),
    product_id: z.string(),
});

const PurchaseSchema = z.object({
    marketer_id: z.string(),
    product_id: z.string(),
    order_id: z.string(),
    amount: z.number().positive(),
});

export class TrackingController {
    static async visit(req: Request, res: Response) {
        try {
            const { id, m } = req.query;

            if (!id || !m) {
                return res.status(400).json({ error: "Product ID and Marketer ID required" });
            }

            await prisma.visit.create({
                data: {
                    productId: id as string,
                    marketerId: m as string,
                    ip: (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress,
                    device: req.headers["user-agent"],
                },
            });

            // Redirect to a frontend product page if needed, for now just success
            res.json({ message: "Visit tracked" });
        } catch (error) {
            res.status(500).json({ error: "Failed to track visit" });
        }
    }

    static async addToCart(req: Request, res: Response) {
        try {
            const { marketer_id, product_id } = ATC_Schema.parse(req.body);

            await prisma.addToCart.create({
                data: {
                    marketerId: marketer_id,
                    productId: product_id,
                },
            });

            res.json({ message: "Add-to-cart tracked" });
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Failed to track ATC" });
        }
    }

    static async purchase(req: Request, res: Response) {
        try {
            const data = PurchaseSchema.parse(req.body);

            // Simple commission logic (10% if not specified elsewhere)
            const commission = data.amount * 0.1;

            const purchase = await prisma.purchase.create({
                data: {
                    marketerId: data.marketer_id,
                    productId: data.product_id,
                    orderId: data.order_id,
                    amount: data.amount,
                    commission: commission,
                },
            });

            res.json({ message: "Purchase tracked", purchase });
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Failed to track purchase" });
        }
    }
}
