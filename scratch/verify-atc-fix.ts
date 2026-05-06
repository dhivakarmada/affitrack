import { PrismaClient } from "@prisma/client-sqlite";
import axios from "axios";

const prisma = new PrismaClient();
const BACKEND_URL = "http://localhost:3001/api/track";

async function verifyFix() {
    console.log("--- Starting ATC Fix Verification ---");

    // 1. Get a marketer and a product
    const marketer = await prisma.user.findFirst({ where: { role: "marketer" } });
    const product = await prisma.product.findFirst();

    if (!marketer || !product) {
        console.error("Missing seed data (marketer or product)");
        return;
    }

    console.log(`Using Marketer: ${marketer.email}, Product: ${product.name} (${product.id})`);

    // 2. Simulate a Visit (Click)
    console.log("Simulating a visit...");
    const visitRes = await axios.get(`${BACKEND_URL}/visit`, {
        params: {
            ref: marketer.marketerId,
            product_id: product.id
        }
    });

    const clickId = visitRes.data.data.click_id;
    console.log(`Received Click ID: ${clickId}`);

    // 3. Simulate an ATC with a SLUG (not CUID)
    console.log("Simulating ATC with a slug...");
    const atcRes = await axios.post(`${BACKEND_URL}/add_to_cart`, {
        product_id: "some-random-slug", // This should be resolved to the product.id on backend
        click_id: clickId,
        url: product.websiteUrl // Helping resolution
    });

    console.log("ATC Response:", atcRes.data);

    // 4. Verify in DB
    const atcRecord = await prisma.addToCart.findFirst({
        where: { clickId: clickId }
    });

    if (atcRecord) {
        console.log("✅ SUCCESS: ATC record found in DB!");
        console.log("Recorded Product ID:", atcRecord.productId);
        if (atcRecord.productId === product.id) {
            console.log("✅ SUCCESS: Product ID correctly resolved to CUID!");
        } else {
            console.error("❌ FAILURE: Product ID mismatch!");
        }
    } else {
        console.error("❌ FAILURE: No ATC record found in DB!");
    }
}

verifyFix()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
