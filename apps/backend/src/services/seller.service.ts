import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";

export class SellerService {
    static async createProduct(sellerId: string, data: any) {
        const productData = { ...data };
        
        // Sync commission fields for engine
        if (data.commissionType === "percent") {
            productData.productCommissionRate = Number(data.commissionValue) / 100;
            productData.fixedCommissionAmount = null;
        } else if (data.commissionType === "flat") {
            productData.fixedCommissionAmount = Number(data.commissionValue);
            productData.productCommissionRate = null;
        } else {
            productData.productCommissionRate = null;
            productData.fixedCommissionAmount = null;
        }

        const {
            name,
            description,
            price,
            imageUrl,
            websiteUrl,
            commissionType,
            commissionValue,
            status,
            productCommissionRate,
            fixedCommissionAmount
        } = productData;

        return prisma.product.create({
            data: {
                name,
                description,
                price: Number(price),
                imageUrl,
                websiteUrl,
                commissionType,
                commissionValue: Number(commissionValue),
                status: status || "active",
                productCommissionRate,
                fixedCommissionAmount,
                sellerId
            }
        });
    }

    static async getProducts(sellerId: string) {
        const products = await prisma.product.findMany({
            where: { sellerId },
            include: {
                _count: {
                    select: { visits: true, addToCarts: true, purchases: true }
                },
                purchases: {
                    select: { amount: true }
                }
            }
        });

        return products.map(p => ({
            ...p,
            visits_count: p._count.visits,
            atc_count: p._count.addToCarts,
            sales_count: p._count.purchases,
            revenue: p.purchases.reduce((sum, purchase) => sum + purchase.amount, 0)
        }));
    }

    static async getProduct(id: string, sellerId: string) {
        const product = await prisma.product.findFirst({
            where: { id, sellerId }
        });
        if (!product) throw new AppError("Product not found", 404);
        return product;
    }

    static async updateProduct(id: string, sellerId: string, data: any) {
        const productData = { ...data };
        
        // Sync commission fields for engine
        if (data.commissionType === "percent") {
            productData.productCommissionRate = Number(data.commissionValue) / 100;
            productData.fixedCommissionAmount = null;
        } else if (data.commissionType === "flat") {
            productData.fixedCommissionAmount = Number(data.commissionValue);
            productData.productCommissionRate = null;
        } else if (data.commissionType === "none") {
            productData.productCommissionRate = null;
            productData.fixedCommissionAmount = null;
        }

        const {
            name,
            description,
            price,
            imageUrl,
            websiteUrl,
            commissionType,
            commissionValue,
            status,
            productCommissionRate,
            fixedCommissionAmount
        } = productData;

        return prisma.product.update({
            where: { id, sellerId },
            data: {
                name,
                description,
                price: Number(price),
                imageUrl,
                websiteUrl,
                commissionType,
                commissionValue: Number(commissionValue),
                status,
                productCommissionRate,
                fixedCommissionAmount
            }
        });
    }

    static async deleteProduct(id: string, sellerId: string) {
        return prisma.product.delete({
            where: { id, sellerId }
        });
    }

    static async getAnalyticsOverview(sellerId: string) {
        const products = await prisma.product.findMany({ where: { sellerId }, select: { id: true } });
        const productIds = products.map(p => p.id);

        const visits = await prisma.visit.count({
            where: { productId: { in: productIds } }
        });

        const atc = await prisma.addToCart.count({
            where: { productId: { in: productIds } }
        });

        const purchases = await prisma.purchase.aggregate({
            where: { productId: { in: productIds } },
            _count: { id: true },
            _sum: { amount: true }
        });

        return {
            total_visits: visits,
            total_atc: atc,
            total_purchases: purchases._count.id,
            total_revenue: purchases._sum.amount || 0,
            products_count: productIds.length
        };
    }

    static async getAnalyticsData(sellerId: string) {
        const products = await prisma.product.findMany({ where: { sellerId }, select: { id: true } });
        const productIds = products.map(p => p.id);

        // Get last 7 days of data
        const dateLimit = new Date();
        dateLimit.setDate(dateLimit.getDate() - 7);

        const visits = await prisma.visit.groupBy({
            by: ['createdAt'],
            where: { productId: { in: productIds }, createdAt: { gte: dateLimit } },
            _count: { id: true }
        });

        const atc = await prisma.addToCart.groupBy({
            by: ['createdAt'],
            where: { productId: { in: productIds }, createdAt: { gte: dateLimit } },
            _count: { id: true }
        });

        const purchases = await prisma.purchase.groupBy({
            by: ['createdAt'],
            where: { productId: { in: productIds }, createdAt: { gte: dateLimit } },
            _count: { id: true }
        });

        // Format for Recharts (simplified date grouping)
        const formatData = (items: any[]) => {
            const map = new Map();
            items.forEach(item => {
                const date = item.createdAt.toISOString().split('T')[0];
                map.set(date, (map.get(date) || 0) + item._count.id);
            });
            return map;
        };

        const vMap = formatData(visits);
        const aMap = formatData(atc);
        const pMap = formatData(purchases);

        const result = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            result.unshift({
                name: dateStr,
                visits: vMap.get(dateStr) || 0,
                atc: aMap.get(dateStr) || 0,
                purchases: pMap.get(dateStr) || 0
            });
        }

        return result;
    }

    static async getMarketerStats(sellerId: string) {
        const products = await prisma.product.findMany({ where: { sellerId }, select: { id: true } });
        const productIds = products.map(p => p.id);

        const marketers = await prisma.user.findMany({
            where: {
                role: "marketer",
                sellerMarketersAsMarketer: { some: { sellerId } }
            },
            select: {
                id: true,
                name: true,
                email: true,
                marketerId: true,
                purchases: {
                    where: { productId: { in: productIds } },
                    select: { 
                        amount: true,
                        commissions: {
                            select: { isSuspicious: true },
                            take: 1
                        }
                    }
                },
                visits: {
                    where: { productId: { in: productIds } },
                    select: { id: true }
                },
                addToCarts: {
                    where: { productId: { in: productIds } },
                    select: { id: true }
                }
            }
        });

        return marketers.map(m => ({
            id: m.id,
            name: m.name,
            email: m.email,
            marketerId: m.marketerId,
            sales: m.purchases.length,
            clicks: m.visits.length,
            atc: m.addToCarts.length,
            revenue: m.purchases.reduce((sum, p) => sum + p.amount, 0),
            fraud_count: m.purchases.filter(p => p.commissions[0]?.isSuspicious).length
        })).sort((a, b) => b.revenue - a.revenue);
    }

    static async getMarketers(sellerId: string) {
        // Updated to use the more efficient implementation from getMarketerStats
        return this.getMarketerStats(sellerId);
    }

    static async generateAffiliateLink(sellerId: string, productId: string, marketerId: string) {
        // Verify product belongs to seller
        const product = await prisma.product.findFirst({
            where: { id: productId, sellerId }
        });
        if (!product) throw new AppError("Product not found or unauthorized", 404);

        // Verify marketer exists
        const marketer = await prisma.user.findFirst({
            where: { id: marketerId, role: "marketer" }
        });
        if (!marketer) throw new AppError("Marketer not found", 404);

        const uniqueCode = `link_${Math.random().toString(36).substring(2, 9)}`;
        const refId = marketer.marketerId || marketer.id;

        // Build link using seller's website URL if available, otherwise platform URL
        const backendUrl = process.env.BACKEND_URL || "http://localhost:3001";
        const fullLink = `${backendUrl}/api/track/l/${uniqueCode}`;

        return prisma.affiliateLink.create({
            data: {
                productId,
                marketerId,
                uniqueCode,
                fullLink
            }
        });
    }

    static async associateMarketer(sellerId: string, marketerId: string) {
        // Find marketer by either their marketerId (MKT_XXXXXX) or their user id
        const marketer = await prisma.user.findFirst({
            where: {
                role: "marketer",
                OR: [
                    { marketerId: marketerId },
                    { id: marketerId }
                ]
            },
            select: {
                id: true,
                name: true,
                email: true,
                marketerId: true,
                phone: true,
                altPhone: true,
                altEmail: true,
            }
        });
        if (!marketer) throw new AppError("Marketer not found. Please check the Unique ID.", 404);

        // Create persistent seller-marketer relationship
        await prisma.sellerMarketer.upsert({
            where: {
                sellerId_marketerId: { sellerId, marketerId: marketer.id }
            },
            update: {},
            create: { sellerId, marketerId: marketer.id }
        });

        return {
            message: "Marketer Added Successfully",
            marketer
        };
    }

    static async getAffiliateLinks(sellerId: string) {
        const products = await prisma.product.findMany({ where: { sellerId }, select: { id: true } });
        const productIds = products.map(p => p.id);

        return prisma.affiliateLink.findMany({
            where: { productId: { in: productIds } },
            include: {
                product: { select: { name: true, price: true } },
                marketer: { select: { name: true, email: true, marketerId: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async getPaymentRequests(sellerId: string) {
        return prisma.paymentRequest.findMany({
            where: { sellerId },
            include: {
                marketer: { select: { name: true, email: true, marketerId: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async updatePaymentRequest(id: string, sellerId: string, status: string, note?: string) {
        const request = await prisma.paymentRequest.findFirst({ where: { id, sellerId } });
        if (!request) throw new AppError("Payment request not found", 404);

        return prisma.paymentRequest.update({
            where: { id },
            data: { status, ...(note ? { note } : {}) }
        });
    }

    static async removeMarketer(sellerId: string, marketerId: string) {
        return prisma.sellerMarketer.deleteMany({
            where: { sellerId, marketerId }
        });
    }
}
