import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import bcrypt from "bcryptjs";

export class AdminService {
    // --- USER MANAGEMENT ---

    static async getSellers() {
        return prisma.user.findMany({
            where: { role: "seller" },
            select: {
                id: true,
                name: true,
                email: true,
                status: true,
                createdAt: true,
                _count: { select: { products: true, purchases: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async getMarketers() {
        return prisma.user.findMany({
            where: { role: "marketer" },
            select: {
                id: true,
                name: true,
                email: true,
                status: true,
                salesCount: true,
                createdAt: true,
                _count: { select: { affiliateLinks: true, commissions: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async updateUserStatus(id: string, status: string) {
        const user = await prisma.user.update({
            where: { id },
            data: { status }
        });

        await prisma.securityLog.create({
            data: {
                userId: id,
                action: status === "blocked" ? "SUSPENSION" : "ACTIVATION",
                details: `User status changed to ${status} by admin`
            }
        });

        return user;
    }

    static async createUser(data: any) {
        const hashedPassword = await bcrypt.hash(data.password, 12);
        return prisma.user.create({
            data: {
                ...data,
                role: data.role.toLowerCase(),
                password: hashedPassword,
                isVerified: true
            }
        });
    }

    // --- PRODUCT MANAGEMENT ---

    static async getAllProducts() {
        return prisma.product.findMany({
            include: {
                seller: { select: { name: true, email: true } },
                _count: { select: { purchases: true, visits: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async deleteProduct(id: string) {
        return prisma.product.delete({ where: { id } });
    }

    // --- COMMISSION & PAYOUTS ---

    static async getCommissions(filters: any = {}) {
        return prisma.commission.findMany({
            where: filters,
            include: {
                marketer: { select: { name: true, email: true } },
                purchase: true
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async markCommissionsAsPaid(ids: string[]) {
        return prisma.commission.updateMany({
            where: { id: { in: ids } },
            data: { payoutStatus: "paid" }
        });
    }

    // --- ANALYTICS & MONITORING ---

    static async getPlatformAnalytics() {
        const [
            sellers, marketers, products, visits, purchases, commissions
        ] = await Promise.all([
            prisma.user.count({ where: { role: "seller" } }),
            prisma.user.count({ where: { role: "marketer" } }),
            prisma.product.count(),
            prisma.visit.count(),
            prisma.purchase.count(),
            prisma.commission.aggregate({
                _sum: { commissionAmount: true, bonusAmount: true },
                where: { payoutStatus: "paid" }
            })
        ]);

        const revenue = await prisma.purchase.aggregate({
            _sum: { amount: true }
        });

        const pendingPayouts = await prisma.commission.aggregate({
            _sum: { commissionAmount: true },
            where: { payoutStatus: "unpaid" }
        });

        // Device Distribution
        const deviceGroups = await prisma.visit.groupBy({
            by: ["deviceType"],
            _count: { id: true }
        });

        return {
            stats: {
                totalSellers: sellers,
                totalMarketers: marketers,
                totalProducts: products,
                totalVisits: visits,
                totalPurchases: purchases,
                totalRevenue: Number(revenue._sum.amount || 0),
                commissionPaid: Number(commissions._sum.commissionAmount || 0) + Number(commissions._sum.bonusAmount || 0),
                pendingPayouts: Number(pendingPayouts._sum.commissionAmount || 0)
            },
            devices: deviceGroups.map((d: any) => ({ type: d.deviceType || "Unknown", count: d._count.id }))
        };
    }

    static async getFraudLogs() {
        return prisma.commission.findMany({
            where: { isSuspicious: true },
            include: {
                marketer: { select: { name: true, email: true } },
                purchase: { include: { product: true } }
            },
            orderBy: { createdAt: "desc" }
        });
    }

    static async getSecurityLogs() {
        return prisma.securityLog.findMany({
            include: { user: { select: { name: true, email: true } } },
            orderBy: { createdAt: "desc" },
            take: 100
        });
    }

    // --- SETTINGS ---

    static async getSettings() {
        let settings = await prisma.platformSettings.findFirst();
        if (!settings) {
            settings = await prisma.platformSettings.create({ data: { id: "global" } });
        }
        return settings;
    }

    static async deleteUser(id: string) {
        return prisma.user.delete({ where: { id } });
    }

    static async updateSettings(data: any) {
        return prisma.platformSettings.update({
            where: { id: "global" },
            data
        });
    }

    // --- DASHBOARD OVERVIEW (10 KPIs) ---

    static async getDashboardOverview() {
        const [
            totalSellers, totalMarketers, totalProducts,
            totalVisits, totalATC, totalPurchases,
            revenueAgg, commissionPaidAgg, pendingPayoutsAgg, fraudAlerts
        ] = await Promise.all([
            prisma.user.count({ where: { role: "seller" } }),
            prisma.user.count({ where: { role: "marketer" } }),
            prisma.product.count(),
            prisma.visit.count(),
            prisma.addToCart.count(),
            prisma.purchase.count(),
            prisma.purchase.aggregate({ _sum: { amount: true } }),
            prisma.commission.aggregate({ _sum: { commissionAmount: true, bonusAmount: true }, where: { payoutStatus: "paid" } }),
            prisma.commission.aggregate({ _sum: { commissionAmount: true }, where: { payoutStatus: "unpaid" } }),
            prisma.commission.count({ where: { isSuspicious: true } })
        ]);

        return {
            totalSellers,
            totalMarketers,
            totalProducts,
            totalVisits,
            totalATC,
            totalPurchases,
            totalRevenue: Number(revenueAgg._sum.amount || 0),
            commissionPaid: Number(commissionPaidAgg._sum.commissionAmount || 0) + Number(commissionPaidAgg._sum.bonusAmount || 0),
            pendingPayouts: Number(pendingPayoutsAgg._sum.commissionAmount || 0),
            fraudAlerts
        };
    }

    // --- EVENT LOGS (Combined) ---

    static async getEventLogs(type?: string) {
        if (type === 'visits') {
            const visits = await prisma.visit.findMany({
                take: 100,
                orderBy: { createdAt: 'desc' },
                include: {
                    marketer: { select: { name: true, email: true, marketerId: true } },
                    product: { select: { name: true, websiteUrl: true } }
                }
            });
            return visits.map(v => ({ ...v, type: 'visit' }));
        }
        if (type === 'purchases') {
            const purchases = await prisma.purchase.findMany({
                take: 100,
                orderBy: { createdAt: 'desc' },
                include: {
                    marketer: { select: { name: true, email: true } },
                    product: { select: { name: true } }
                }
            });
            return purchases.map(p => ({ ...p, type: 'purchase' }));
        }
        // Default: return security logs
        return prisma.securityLog.findMany({
            take: 100,
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { name: true, email: true, role: true } } }
        });
    }

    // --- SUBSCRIPTION PLAN CRUD ---

    static async getSubscriptionPlans() {
        return prisma.subscriptionPlan.findMany({
            orderBy: { price: 'asc' },
            include: { _count: { select: { subscriptions: true } } }
        });
    }

    static async createSubscriptionPlan(data: { name: string; price: number; maxLinks: number; features?: string }) {
        return prisma.subscriptionPlan.create({ data });
    }

    static async updateSubscriptionPlan(id: string, data: any) {
        return prisma.subscriptionPlan.update({ where: { id }, data });
    }

    static async deleteSubscriptionPlan(id: string) {
        return prisma.subscriptionPlan.delete({ where: { id } });
    }

    // --- LINK TRACKING LOGS ---

    static async getTrackingLogs(page: number = 1, limit: number = 50) {
        const skip = (page - 1) * limit;
        const [visits, totalVisits] = await Promise.all([
            prisma.visit.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    marketer: { select: { name: true, email: true, marketerId: true } },
                    product: { select: { name: true, websiteUrl: true, price: true } }
                }
            }),
            prisma.visit.count()
        ]);
        return { visits, total: totalVisits, page, totalPages: Math.ceil(totalVisits / limit) };
    }
}
