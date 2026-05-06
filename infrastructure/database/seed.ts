import { PrismaClient } from "@prisma/client-sqlite";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash("Password123!", 12);

    const users = [
        {
            name: "Super Admin",
            email: "admin@affi.com",
            password: hashedPassword,
            role: "admin",
            status: "active",
            isVerified: true,
        },
        {
            name: "Premium Seller",
            email: "seller@affi.com",
            password: hashedPassword,
            role: "seller",
            status: "active",
            isVerified: true,
        },
        {
            name: "Expert Marketer",
            email: "marketer@affi.com",
            password: hashedPassword,
            role: "marketer",
            marketerId: "MKT_EXPERT",
            status: "active",
            isVerified: true,
        },
        {
            name: "sunny",
            email: "sunny@gmail.com",
            password: hashedPassword,
            role: "seller",
            sellerId: "SEL_SUNNY",
            status: "active",
            isVerified: true,
        },
        {
            name: "john",
            email: "john@gmail.com",
            password: hashedPassword,
            role: "marketer",
            marketerId: "MKT_SCH9UI",
            status: "active",
            isVerified: true,
        },
    ];

    console.log("Seeding users...");

    for (const user of users) {
        await prisma.user.upsert({
            where: { email: user.email },
            update: {
                name: user.name,
                role: user.role as any,
                marketerId: (user as any).marketerId,
                sellerId: (user as any).sellerId,
                status: user.status,
                isVerified: user.isVerified,
            },
            create: {
                name: user.name,
                email: user.email,
                password: user.password,
                role: user.role as any,
                marketerId: (user as any).marketerId,
                sellerId: (user as any).sellerId,
                status: user.status,
                isVerified: user.isVerified,
            },
        });
    }

    console.log("Seed completed successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
