import { Response } from "express";
import prisma from "../config/db";
import { AuthRequest } from "../middleware/auth.middleware";
import { z } from "zod";

const LinkSchema = z.object({
    marketerId: z.string(),
    productId: z.string(),
});

export class LinkController {
    static async create(req: AuthRequest, res: Response) {
        try {
            const { marketerId, productId } = LinkSchema.parse(req.body);

            // Verify product belongs to seller
            const product = await prisma.product.findUnique({
                where: { id: productId, sellerId: req.user!.id },
            });

            if (!product) {
                return res.status(404).json({ error: "Product not found or unauthorized" });
            }

            const uniqueLink = `${process.env.FRONTEND_URL || "http://localhost:3000"}/p/${productId}?m=${marketerId}`;

            const link = await prisma.affiliateLink.create({
                data: {
                    marketerId,
                    productId,
                    uniqueLink,
                },
            });

            res.status(201).json(link);
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Failed to create link" });
        }
    }
}
