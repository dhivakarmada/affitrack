import { test, expect } from '@playwright/test';
import { PrismaClient } from '@prisma/client-sqlite';

const prisma = new PrismaClient({
    datasources: { db: { url: 'file:C:/coding/affi/infrastructure/database/prisma/dev.db' } },
});

test.describe('Fraud & Edge Case Simulation', () => {
    const productId = 'test-shoes-101';
    let marketerId = '';

    test.beforeAll(async () => {
        const marketer = await prisma.user.findFirst({ where: { email: 'test-marketer@affi.com' } });
        marketerId = marketer!.id;
    });

    test.afterAll(async () => {
        await prisma.$disconnect();
    });

    test('Step 8: Duplicate Visit Spam Prevention (Same IP)', async ({ page }) => {
        console.log('Testing duplicate visit spam prevention...');
        const affiliateUrl = `http://localhost:3000/p/${productId}?m=${marketerId}`;

        // First visit
        await page.goto(affiliateUrl);
        await page.waitForResponse(resp => resp.url().includes('/api/track/visit'));

        const count1 = await prisma.visit.count({ where: { productId, marketerId } });

        // Rapid duplicate visit (within 2s cooldown)
        await page.goto(affiliateUrl);
        await page.waitForTimeout(500);

        const count2 = await prisma.visit.count({ where: { productId, marketerId } });

        // Success condition: Visit count should not increase due to same-IP cooldown logic
        // (Assuming backend has a cooldown, usually 1 hour or similar)
        expect(count2).toBe(count1);
        console.log('✅ Duplicate visit blocked by spam prevention.');
    });

    test('Step 9: Open -> Close -> Reopen Performance', async ({ page, context }) => {
        console.log('Testing Link Reopening Persistence...');
        const affiliateUrl = `http://localhost:3000/p/${productId}?m=${marketerId}`;

        await page.goto(affiliateUrl);
        await page.waitForResponse(resp => resp.url().includes('/api/track/visit'));

        // Close page (browser context remains)
        await page.close();

        // Reopen
        const newPage = await context.newPage();
        await newPage.goto(`http://localhost:3000/p/${productId}`);
        await newPage.waitForLoadState('networkidle');

        const cookies = await context.cookies();
        const sourceCookie = cookies.find(c => c.name === 'affiliate_source');
        expect(sourceCookie?.value).toBe(marketerId);
        console.log('✅ Attribution persists after page reload/reopen.');
        await newPage.close();
    });

    test('Step 8: Cookie Tampering Resilience', async ({ page, context }) => {
        console.log('Testing cookie tampering resilience...');
        await context.addCookies([{
            name: 'affiliate_source',
            value: 'HACKED_MARKETER_ID',
            url: 'http://localhost:3000'
        }]);

        await page.goto(`http://localhost:3000/p/${productId}`);
        await page.click('#purchase-btn');
        const response = await page.waitForResponse(resp => resp.url().includes('/api/track/purchase'));

        // System should either reject or ignore the invalid marketer_id
        const body = await response.json();
        // If it returns 200, we check if a commission was created for 'HACKED_MARKETER_ID'
        const commission = await prisma.commission.findFirst({
            where: { marketerId: 'HACKED_MARKETER_ID' }
        });
        expect(commission).toBeNull();
        console.log('✅ Fraudulent commission blocked.');
    });
});
