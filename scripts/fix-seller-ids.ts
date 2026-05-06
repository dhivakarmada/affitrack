import { prisma } from "../apps/backend/src/config/prisma";

async function fixSellerIds() {
    console.log("Fixing missing Seller IDs...");
    const sellers = await prisma.user.findMany({
        where: { 
            role: "seller",
            sellerId: null
        }
    });

    console.log(`Found ${sellers.length} sellers without IDs`);

    for (const seller of sellers) {
        const sellerId = `SEL_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        await prisma.user.update({
            where: { id: seller.id },
            data: { sellerId }
        });
        console.log(`Updated seller ${seller.email} with ID: ${sellerId}`);
    }

    console.log("Done!");
}

fixSellerIds().catch(console.error);
