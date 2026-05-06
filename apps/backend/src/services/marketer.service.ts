import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";

export class MarketerService {
    static async getDashboard(marketerId: string) {
        const clicks = await prisma.visit.count({
            where: { marketerId }
        });

        const atc = await prisma.addToCart.count({
            where: { marketerId }
        });

        const purchases = await prisma.purchase.aggregate({
            where: { marketerId },
            _count: { id: true },
            _sum: { amount: true, commission: true }
        });

        // Get product breakdown for the small chart
        const productBreakdown = await prisma.visit.groupBy({
            by: ['productId'],
            where: { marketerId },
            _count: { id: true },
            orderBy: { _count: { id: 'desc' } },
            take: 5
        });

        const products = await prisma.product.findMany({
            where: { id: { in: productBreakdown.map(p => p.productId) } },
            select: { id: true, name: true }
        });

        const productStats = await Promise.all(productBreakdown.map(async (pb) => {
            const product = products.find(p => p.id === pb.productId);
            const atc = await prisma.addToCart.count({
                where: { marketerId, productId: pb.productId }
            });
            return {
                id: pb.productId,
                name: product?.name || "Unknown",
                clicks: pb._count.id,
                atc: atc
            };
        }));

        return {
            totalClicks: clicks,
            totalATC: atc,
            totalPurchases: purchases._count.id,
            totalEarnings: purchases._sum.commission || 0,
            productPerformance: productStats
        };
    }

    static async getProducts(marketerId: string) {
        // Only return products that the marketer has an affiliate link for
        const links = await prisma.affiliateLink.findMany({
            where: { marketerId },
            include: { product: true }
        });

        // Enhance with performance stats per product
        const productsWithStats = await Promise.all(links.map(async (link) => {
            const [clicks, atc, sales] = await Promise.all([
                prisma.visit.count({ where: { marketerId, productId: link.productId } }),
                prisma.addToCart.count({ where: { marketerId, productId: link.productId } }),
                prisma.purchase.aggregate({
                    where: { marketerId, productId: link.productId },
                    _count: { id: true },
                    _sum: { commission: true }
                })
            ]);

            return {
                ...link.product,
                linkId: link.id,
                affiliateLink: link.fullLink,
                clicks,
                atc,
                sales: sales._count.id,
                earnings: sales._sum.commission || 0
            };
        }));

        return productsWithStats;
    }

    static async getPerformanceData(marketerId: string) {
        const dateLimit = new Date();
        dateLimit.setDate(dateLimit.getDate() - 7);

        const visits = await prisma.visit.groupBy({
            by: ['createdAt'],
            where: { marketerId, createdAt: { gte: dateLimit } },
            _count: { id: true }
        });

        const atc = await prisma.addToCart.groupBy({
            by: ['createdAt'],
            where: { marketerId, createdAt: { gte: dateLimit } },
            _count: { id: true }
        });

        const purchases = await prisma.purchase.groupBy({
            by: ['createdAt'],
            where: { marketerId, createdAt: { gte: dateLimit } },
            _count: { id: true },
            _sum: { commission: true }
        });

        const formatData = (items: any[], key: string) => {
            const map = new Map();
            items.forEach(item => {
                const date = item.createdAt.toISOString().split('T')[0];
                map.set(date, (map.get(date) || 0) + (key === 'commission' ? item._sum.commission : item._count.id));
            });
            return map;
        };

        const vMap = formatData(visits, 'clicks');
        const aMap = formatData(atc, 'atc');
        const pMap = formatData(purchases, 'sales');
        const cMap = formatData(purchases, 'commission');

        const result = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            result.unshift({
                name: dateStr,
                clicks: vMap.get(dateStr) || 0,
                atc: aMap.get(dateStr) || 0,
                sales: pMap.get(dateStr) || 0,
                earnings: cMap.get(dateStr) || 0
            });
        }

        return result;
    }

    static async getProduct(marketerId: string, productId: string) {
        const link = await prisma.affiliateLink.findFirst({
            where: { marketerId, productId },
            include: { product: { include: { seller: true } } }
        });

        if (!link) {
            throw new AppError("You don't have an affiliate link for this product", 403);
        }

        const [clicks, atc, sales] = await Promise.all([
            prisma.visit.count({ where: { marketerId, productId } }),
            prisma.addToCart.count({ where: { marketerId, productId } }),
            prisma.purchase.aggregate({
                where: { marketerId, productId },
                _count: { id: true },
                _sum: { commission: true }
            })
        ]);

        return {
            ...link.product,
            affiliateLink: link.fullLink,
            stats: {
                clicks,
                atc,
                sales: sales._count.id,
                earnings: sales._sum.commission || 0,
                conversion: clicks > 0 ? ((sales._count.id / clicks) * 100).toFixed(2) : "0"
            }
        };
    }

    static async getCommissions(marketerId: string) {
        const purchases = await prisma.purchase.findMany({
            where: { marketerId },
            include: {
                product: { select: { name: true, imageUrl: true } },
                commissions: {
                    select: {
                        isSuspicious: true,
                        fraudReason: true
                    },
                    take: 1
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return purchases.map(p => ({
            ...p,
            isSuspicious: p.commissions[0]?.isSuspicious || false,
            fraudReason: p.commissions[0]?.fraudReason || null
        }));
    }

    static async getAffiliateLinks(marketerId: string) {
        return prisma.affiliateLink.findMany({
            where: { marketerId },
            include: {
                product: { select: { name: true, imageUrl: true, price: true, seller: { select: { name: true } } } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async createWithdrawRequest(marketerId: string, sellerId: string, amount: number) {
        return prisma.paymentRequest.create({
            data: {
                amount,
                marketer: { connect: { id: marketerId } },
                seller: { connect: { id: sellerId } }
            }
        });
    }

    static async getWithdrawRequests(marketerId: string) {
        return prisma.paymentRequest.findMany({
            where: { marketerId },
            include: {
                seller: { select: { name: true, email: true, sellerId: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async associateSeller(marketerId: string, sellerPublicId: string) {
        const seller = await prisma.user.findFirst({
            where: {
                sellerId: sellerPublicId,
                role: "seller"
            }
        });

        if (!seller) {
            throw new AppError("Seller with this ID not found", 404);
        }

        return prisma.sellerMarketer.upsert({
            where: {
                sellerId_marketerId: {
                    sellerId: seller.id,
                    marketerId
                }
            },
            update: {},
            create: {
                sellerId: seller.id,
                marketerId
            }
        });
    }
}
