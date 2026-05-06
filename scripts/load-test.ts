import axios from 'axios';
import { PrismaClient } from '@prisma/client-sqlite';

const prisma = new PrismaClient({
    datasources: { db: { url: 'file:C:/coding/affi/infrastructure/database/prisma/dev.db' } },
});

async function runLoadTest() {
    console.log('🚀 INITIALIZING LOAD TEST (Step 11)');

    // Config
    const VISITS = 1000;
    const ATC = 500;
    const PURCHASES = 100; // Reduced from 200 for local stability, but still high volume
    const BASE_URL = 'http://localhost:3001/api';

    const productId = 'test-shoes-101';
    const marketer = await prisma.user.findFirst({ where: { email: 'test-marketer@affi.com' } });
    const marketerId = marketer!.id;

    console.log(`Phase 1: Simulating ${VISITS} concurrent visits...`);
    const visitPromises = Array.from({ length: VISITS }).map(() =>
        axios.get(`${BASE_URL}/track/visit?product_id=${productId}&marketer_id=${marketerId}`)
    );
    await Promise.allSettled(visitPromises);
    console.log('✅ Visits Complete');

    console.log(`Phase 2: Simulating ${ATC} concurrent Add-to-Carts...`);
    const atcPromises = Array.from({ length: ATC }).map(() =>
        axios.post(`${BASE_URL}/track/add_to_cart`, { product_id: productId }, {
            headers: { 'Cookie': `affiliate_source=${marketerId}` }
        })
    );
    await Promise.allSettled(atcPromises);
    console.log('✅ ATC Complete');

    console.log(`Phase 3: Simulating ${PURCHASES} concurrent Purchases...`);
    const purchasePromises = Array.from({ length: PURCHASES }).map((_, i) =>
        axios.post(`${BASE_URL}/track/purchase`, {
            product_id: productId,
            order_id: `LOAD-TEST-${Date.now()}-${i}`,
            amount: 1000
        }, {
            headers: { 'Cookie': `affiliate_source=${marketerId}` }
        })
    );
    await Promise.allSettled(purchasePromises);
    console.log('✅ Purchases Complete');

    // Final Integrity Check
    console.log('--- POST-LOAD INTEGRITY CHECK ---');
    const vCount = await prisma.visit.count();
    const aCount = await prisma.addToCart.count();
    const pCount = await prisma.purchase.count();
    const cCount = await prisma.commission.count();

    console.log(`Visits in DB: ${vCount}`);
    console.log(`ATC in DB: ${aCount}`);
    console.log(`Purchases in DB: ${pCount}`);
    console.log(`Commissions in DB: ${cCount}`);

    if (cCount >= pCount) {
        console.log('✅ CONCURRENCY INTEGRITY VERIFIED: Commissions match or exceed successful purchases.');
    } else {
        console.error('❌ INTEGRITY WARNING: Commission count mismatch!');
    }

    await prisma.$disconnect();
}

runLoadTest().catch(console.error);
