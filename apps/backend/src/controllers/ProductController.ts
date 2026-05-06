import { Response } from "express";
import prisma from "../config/db";
import { AuthRequest } from "../middleware/auth.middleware";
import { z } from "zod";

const ProductSchema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    price: z.number().positive(),
    imageUrl: z.string().url().optional().or(z.literal("")),
});

export class ProductController {
    static async create(req: AuthRequest, res: Response) {
        try {
            const data = ProductSchema.parse(req.body);
            const sellerId = req.user!.id;

            const product = await prisma.product.create({
                data: {
                    ...data,
                    sellerId,
                },
            });

            res.status(201).json(product);
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Failed to create product" });
        }
    }

    static async getAll(req: AuthRequest, res: Response) {
        try {
            const products = await prisma.product.findMany({
                where: req.user?.role.toUpperCase() === "SELLER" ? { sellerId: req.user.id } : {},
                include: { seller: { select: { name: true } } },
            });
            res.json(products);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch products" });
        }
    }

    static async getOne(req: any, res: Response) {
        try {
            const { id } = req.params;
            const product = await prisma.product.findUnique({
                where: { id },
                include: { seller: { select: { name: true } } },
            });

            if (!product) {
                return res.status(404).json({ error: "Product not found" });
            }

            res.json(product);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch product" });
        }
    }

    static async update(req: AuthRequest, res: Response) {
        try {
            const { id } = req.params;
            const data = ProductSchema.parse(req.body);
            const sellerId = req.user!.id;

            const product = await prisma.product.updateMany({
                where: { id, sellerId },
                data,
            });

            if (product.count === 0) {
                return res.status(404).json({ error: "Product not found or unauthorized" });
            }

            res.json({ message: "Product updated successfully" });
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Failed to update product" });
        }
    }

    static async delete(req: AuthRequest, res: Response) {
        try {
            const { id } = req.params;
            const sellerId = req.user!.id;

            const product = await prisma.product.deleteMany({
                where: { id, sellerId },
            });

            if (product.count === 0) {
                return res.status(404).json({ error: "Product not found or unauthorized" });
            }

            res.json({ message: "Product deleted successfully" });
        } catch (error) {
            res.status(500).json({ error: "Failed to delete product" });
        }
    }
}
