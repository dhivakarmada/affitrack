import { PrismaClient } from "@prisma/client-sqlite";
import axios from "axios";

const prisma = new PrismaClient();
const BACKEND_URL = "http://localhost:3001/api/track";

async function runFullTest() {
    console.log("--- Starting Full Process Test ---");

    // 1. Setup Data
    const marketer = await prisma.user.findFirst({ where: { role: "marketer" } });
    const product = await prisma.product.findFirst({ include: { seller: true } });

    if (!marketer || !product) {
        console.error("Missing seed data");
        return;
    }

    console.log(`Marketer: ${marketer.email}, Product: ${product.name}`);

    // 2. Simulate Visit
    console.log("\n[1] Simulating Visit...");
    const visitRes = await axios.get(`${BACKEND_URL}/visit`, {
        params: { ref: marketer.marketerId, product_id: product.id }
    });
    const clickId = visitRes.data.data.click_id;
    console.log(`Click ID: ${clickId}`);

    // 3. Simulate ATC (Normal)
    console.log("\n[2] Simulating Add To Cart...");
    const atcRes = await axios.post(`${BACKEND_URL}/add_to_cart`, {
        click_id: clickId,
        product_id: product.id
    });
    console.log("ATC Status:", atcRes.data.success);

    // 4. Simulate Purchase (Within 6h window -> Suspicious)
    console.log("\n[3] Simulating Purchase (Suspicious Case: < 6h)...");
    const orderId = `ORD_${Math.random().toString(36).substring(7).toUpperCase()}`;
    const purchaseRes = await axios.post(`${BACKEND_URL}/purchase`, {
        click_id: clickId,
        product_id: product.id,
        order_id: orderId,
        amount: 1000
    });
    console.log("Purchase Response:", purchaseRes.data);

    // 5. Verify in DB
    console.log("\n[4] Verifying in DB...");
    const commission = await prisma.commission.findFirst({
        where: { orderId: orderId }
    });

    if (commission) {
        console.log("Commission Record Found!");
        console.log("Amount:", commission.commissionAmount);
        console.log("Is Suspicious:", commission.isSuspicious);
        console.log("Fraud Reason:", commission.fraudReason);

        if (commission.isSuspicious) {
            console.log("✅ SUCCESS: Fraud detection triggered as expected for rapid conversion.");
        } else {
            console.warn("⚠️ WARNING: Fraud detection NOT triggered. check your config/env.");
        }
    } else {
        console.error("❌ FAILURE: Commission record not found!");
    }

    console.log("\n--- Full Process Test Complete ---");
}

runFullTest()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
