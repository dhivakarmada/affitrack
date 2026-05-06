import { test, expect } from '@playwright/test';
import { PrismaClient } from '@prisma/client-sqlite';
import * as fs from 'fs';

test.describe('Affiliate Tracking Comprehensive Lifecycle', () => {
    const productId = 'test-shoes-101';
    let marketerId = '';
    const password = 'TestPass123!';

    test.beforeAll(async () => {
        const localPrisma = new PrismaClient({
            datasources: { db: { url: 'file:C:/coding/affi/infrastructure/database/prisma/dev.db' } },
        });
        try {
            const marketer = await localPrisma.user.findUnique({ where: { email: 'test-marketer@affi.com' } });
            marketerId = marketer!.id;
        } finally {
            await localPrisma.$disconnect();
        }
    });

    test('Full 12-Step Funnel and Global Dashboard Verification', async ({ page, context }) => {
        const testPrisma = new PrismaClient({
            datasources: { db: { url: 'file:C:/coding/affi/infrastructure/database/prisma/dev.db' } },
        });

        try {
            console.error('--- STARTING COMPREHENSIVE E2E FLOW ---');

            const getStats = async (email: string, role: string, statIds: string[]) => {
                const lp = await context.newPage();
                await lp.goto('http://localhost:3000/login');
                await lp.fill('input[name="email"]', email);
                await lp.fill('input[name="password"]', password);
                await lp.click('button[type="submit"]');
                await lp.waitForURL(`http://localhost:3000/${role}/dashboard`);

                const results: Record<string, number> = {};
                for (const id of statIds) {
                    const text = await lp.locator(`#stat-value-${id}`).innerText();
                    results[id] = parseFloat(text.replace(/[₹$,]/g, ''));
                }
                await lp.close();
                return results;
            };

            // Capture initial states
            console.error('Capturing initial dashboard states...');
            const initialMarketer = await getStats('test-marketer@affi.com', 'marketer', ['total-clicks', 'add-to-carts', 'conversions', 'my-earnings']);
            const initialSeller = await getStats('test-seller@affi.com', 'seller', ['total-visits', 'add-to-carts', 'total-purchases', 'total-revenue']);
            const initialAdmin = await getStats('test-admin@affi.com', 'admin', ['total-revenue']);

            // --- STEP 3: VISIT TRACKING ---
            console.error('Step 3: Visiting affiliate link...');
            const affiliateUrl = `http://localhost:3000/p/${productId}?m=${marketerId}`;
            await page.goto(affiliateUrl);
            await page.waitForResponse(resp => resp.url().includes('/api/track/visit'));

            // Real user simulation
            await page.evaluate(() => window.scrollTo(0, 800));
            await page.waitForTimeout(2000);

            const cookies = await context.cookies();
            const sourceCookie = cookies.find(c => c.name === 'affiliate_source');
            expect(sourceCookie?.value).toBe(marketerId);
            console.error('✅ Cookie Attribution Verified');

            // --- STEP 4: ADD TO CART ---
            console.error('Step 4: Adding to cart...');
            await page.click('#add-to-cart-btn');
            await page.waitForResponse(resp => resp.url().includes('/api/track/add_to_cart'));
            await page.waitForTimeout(1000);

            // --- STEP 5 & 6: PURCHASE & COMMISSION ---
            console.error('Step 5 & 6: Checkout and Purchase...');
            await page.click('#purchase-btn');
            await page.waitForResponse(resp => resp.url().includes('/api/track/purchase'));
            await page.waitForTimeout(3000); // Wait for processing

            // Verify Logic Priority & DB
            const commission = await testPrisma.commission.findFirst({
                where: { marketerId },
                orderBy: { createdAt: 'desc' }
            });
            expect(commission?.commissionAmount).toBe(200); // 15% of 1000 + 50 Bonus
            expect(commission?.baseRate).toBe(0.15);
            console.error('✅ Commission Priority Verified (15% Overridden)');

            // --- STEP 7: DASHBOARD VALIDATION ---
            console.error('Step 7: Final Dashboard Verification...');
            const finalMarketer = await getStats('test-marketer@affi.com', 'marketer', ['total-clicks', 'add-to-carts', 'conversions', 'my-earnings']);
            const finalSeller = await getStats('test-seller@affi.com', 'seller', ['total-visits', 'add-to-carts', 'total-purchases', 'total-revenue']);
            const finalAdmin = await getStats('test-admin@affi.com', 'admin', ['total-revenue']);

            // Marketer Checks
            expect(finalMarketer['total-clicks']).toBe(initialMarketer['total-clicks'] + 1);
            expect(finalMarketer['add-to-carts']).toBe(initialMarketer['add-to-carts'] + 1);
            expect(finalMarketer['conversions']).toBe(initialMarketer['conversions'] + 1);
            expect(finalMarketer['my-earnings']).toBe(initialMarketer['my-earnings'] + 200);

            // Seller Checks
            expect(finalSeller['total-visits']).toBe(initialSeller['total-visits'] + 1);
            expect(finalSeller['add-to-carts']).toBe(initialSeller['add-to-carts'] + 1);
            expect(finalSeller['total-purchases']).toBe(initialSeller['total-purchases'] + 1);
            expect(finalSeller['total-revenue']).toBe(initialSeller['total-revenue'] + 1000);

            // Admin Checks
            expect(finalAdmin['total-revenue']).toBe(initialAdmin['total-revenue'] + 1000);

            console.error('✅ ALL DASHBOARDS UPDATED CORRECTLY');
            console.error('--- COMPREHENSIVE E2E FLOW SUCCESSFUL ---');
        } finally {
            await testPrisma.$disconnect();
        }
    });
});
