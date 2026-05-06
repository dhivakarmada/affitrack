import { PrismaClient } from "@prisma/client-sqlite";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("Cleaning tracking data...");
    await prisma.commission.deleteMany();
    await prisma.purchase.deleteMany();
    await prisma.addToCart.deleteMany();
    await prisma.visit.deleteMany();

    const hashedPassword = await bcrypt.hash("TestPass123!", 12);

    console.log("Seeding test users...");

    // 1. Create Test Users
    const admin = await prisma.user.upsert({
        where: { email: "test-admin@affi.com" },
        update: {},
        create: {
            name: "Test Admin",
            email: "test-admin@affi.com",
            password: hashedPassword,
            role: "admin",
            status: "active",
            isVerified: true,
        },
    });

    const seller = await prisma.user.upsert({
        where: { email: "test-seller@affi.com" },
        update: {
            defaultCommissionRate: 0.05, // 5%
        },
        create: {
            name: "Test Seller (Acme)",
            email: "test-seller@affi.com",
            password: hashedPassword,
            role: "seller",
            status: "active",
            isVerified: true,
            defaultCommissionRate: 0.05,
        },
    });

    const marketer = await prisma.user.upsert({
        where: { email: "test-marketer@affi.com" },
        update: {
            customCommissionRate: 0.15, // 15% override
        },
        create: {
            name: "Test Marketer",
            email: "test-marketer@affi.com",
            password: hashedPassword,
            role: "marketer",
            status: "active",
            isVerified: true,
            customCommissionRate: 0.15,
        },
    });

    console.log("Seeding test product...");

    // 2. Create Test Product
    const product = await prisma.product.upsert({
        where: { id: "test-shoes-101" },
        update: {
            price: 1000,
            productCommissionRate: 0.10, // 10%
        },
        create: {
            id: "test-shoes-101",
            sellerId: seller.id,
            name: "Test Shoes",
            description: "High-performance tracking test shoes.",
            price: 1000,
            status: "active",
            productCommissionRate: 0.10,
        },
    });

    console.log("Seeding affiliate link...");

    // 3. Create Affiliate Link
    await prisma.affiliateLink.upsert({
        where: { uniqueCode: "TESTLINK" },
        update: {},
        create: {
            marketerId: marketer.id,
            productId: product.id,
            uniqueCode: "TESTLINK",
            fullLink: `http://localhost:3000/p/${product.id}?m=${marketer.id}`,
        },
    });

    console.log("Seeding global settings...");
    await prisma.platformSettings.upsert({
        where: { id: "global" },
        update: {
            globalCommissionRate: 0.02, // 2%
        },
        create: {
            id: "global",
            globalCommissionRate: 0.02,
            cookieLifespanDays: 30,
        }
    });

    console.log("Test Seed Completed!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
