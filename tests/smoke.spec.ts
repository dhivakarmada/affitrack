import { test, expect } from '@playwright/test';

test('Simple Page Load', async ({ page }) => {
    await page.goto('/');
    // The landing page has "AffiTrack" in a span
    const brand = await page.locator('span:has-text("AffiTrack")').first();
    await expect(brand).toBeVisible();
    console.log('✅ Basic page load successful');
});
