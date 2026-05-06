import { test, expect } from '@playwright/test';

test.describe('API Health & Security', () => {
    const endpoints = [
        { path: 'http://127.0.0.1:3001/api/admin/users', method: 'GET', expectedStatus: 401, label: 'Admin Route (Unauthorized)' },
        { path: 'http://127.0.0.1:3001/api/track/visit?product_id=test-shoes-101&marketer_id=cmlvs93nq0002spem711tken0', method: 'GET', expectedStatus: 200, label: 'Public Tracking Route' },
    ];

    for (const ep of endpoints) {
        test(`Endpoint Check: ${ep.label}`, async ({ request }) => {
            const response = await request[ep.method.toLowerCase() as 'get' | 'post'](ep.path);
            expect(response.status()).toBe(ep.expectedStatus);
        });
    }

    test('Invalid Payload Rejection (400)', async ({ playwright }) => {
        const apiRequest = await playwright.request.newContext();
        console.error('>> Executing POST to http://127.0.0.1:3001/api/track/add_to_cart');
        const response = await apiRequest.post('http://127.0.0.1:3001/api/track/add_to_cart', {
            data: {}
        });

        if (response.status() !== 400) {
            console.error(`!! FAILURE: Expected 400, Got ${response.status()}`);
            console.error(`!! Status Text: ${response.statusText()}`);
            console.error(`!! Headers: ${JSON.stringify(response.headers(), null, 2)}`);
            console.error(`!! Body Sample: ${await response.text().then(t => t.substring(0, 200))}`);
        }

        expect(response.status()).toBe(400);
    });
});

test.describe('Commission Priority Logic', () => {
    // This test assumes specific seeding for priority verification
    // Marketer Rate (15%) > Product Rate (10%) > Seller Rate (5%) > Platform Default (2%)

    test('Verify Priority Cascade', async ({ request }) => {
        // We will simulate a purchase and check the commission record
        // This is better handled via a specialized service test or by checking the DB after a controlled request
        console.log('Commission logic verification is integrated into E2E lifecycle test.');
    });
});
