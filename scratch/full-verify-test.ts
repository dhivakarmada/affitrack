
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

async function runTest() {
    console.log('🚀 Starting Full End-to-End Verification');

    try {
        // 1. Seller Login
        console.log('\n--- 1. Seller Login ---');
        const sellerLogin = await axios.post(`${API_URL}/auth/login`, {
            email: 'sunny@gmail.com',
            password: 'sunny123'
        });
        const sellerToken = sellerLogin.data.data.token;
        const sellerId = sellerLogin.data.data.user.id;
        const sellerHeaders = { Authorization: `Bearer ${sellerToken}` };
        console.log('✅ Seller Login Success:', sellerLogin.data.data.user.name);

        // 2. Add Product
        console.log('\n--- 2. Add Product ---');
        const productData = {
            name: 'Mitti Shirt',
            description: 'A stylish mitti shirt from Tones Fashion',
            price: 1200,
            imageUrl: 'https://www.tonesfashion.com/cdn/shop/files/Main_2.jpg?v=1775285006&width=1220',
            websiteUrl: 'https://www.tonesfashion.com/collections/new-launch/products/mitti-shirt-copy',
            commissionType: 'flat',
            commissionValue: 100,
            status: 'active'
        };

        const addProduct = await axios.post(`${API_URL}/seller/products`, productData, { headers: sellerHeaders });
        const productId = addProduct.data.data.id;
        console.log('✅ Product Created:', addProduct.data.data.name, 'ID:', productId);

        // 3. Marketer Login
        console.log('\n--- 3. Marketer Login ---');
        const marketerLogin = await axios.post(`${API_URL}/auth/login`, {
            email: 'john@gmail.com',
            password: 'john@123'
        });
        const marketerToken = marketerLogin.data.data.token;
        const marketerId = marketerLogin.data.data.user.id;
        const marketerHeaders = { Authorization: `Bearer ${marketerToken}` };
        console.log('✅ Marketer Login Success:', marketerLogin.data.data.user.name, 'Public ID:', marketerLogin.data.data.user.marketerId);

        // 4. Associate Marketer with Seller
        console.log('\n--- 4. Associate Marketer ---');
        await axios.post(`${API_URL}/marketer/sellers/associate`, {
            seller_id: 'SEL_SUNNY' 
        }, { headers: marketerHeaders });
        console.log('✅ Marketer Associated with Seller');

        // 5. Simulate Tracking (Visit)
        console.log('\n--- 5. Simulate Tracking: Visit ---');
        const visit = await axios.get(`${API_URL}/track/visit`, {
            params: {
                product_id: productId,
                ref: 'MKT_SCH9UI'
            }
        });
        console.log('✅ Visit Tracked');

        // 6. Simulate Tracking: Add to Cart
        console.log('\n--- 6. Simulate Tracking: ATC ---');
        await axios.post(`${API_URL}/track/add_to_cart`, {
            product_id: productId,
            marketer_id: 'MKT_SCH9UI'
        });
        console.log('✅ ATC Tracked');

        // 7. Simulate Tracking: Purchase
        console.log('\n--- 7. Simulate Tracking: Purchase ---');
        const purchase = await axios.post(`${API_URL}/track/purchase`, {
            product_id: productId,
            order_id: `ORDER_${Date.now()}`,
            amount: 1200,
            marketer_id: 'MKT_SCH9UI'
        });
        console.log('✅ Purchase Tracked. Commission calculated:', purchase.data.data.commission);

        // 8. Verify Stats (Seller Side)
        console.log('\n--- 8. Verify Seller Stats ---');
        const sellerStats = await axios.get(`${API_URL}/seller/analytics/overview`, { headers: sellerHeaders });
        console.log('✅ Seller Stats:', JSON.stringify(sellerStats.data.data, null, 2));

        // 9. Verify Stats (Marketer Side)
        console.log('\n--- 9. Verify Marketer Stats ---');
        const marketerStats = await axios.get(`${API_URL}/marketer/dashboard`, { headers: marketerHeaders });
        console.log('✅ Marketer Stats:', JSON.stringify(marketerStats.data.data, null, 2));

        // 10. Payment Request
        console.log('\n--- 10. Payment Request ---');
        const payReq = await axios.post(`${API_URL}/marketer/withdraw`, {
            seller_id: sellerId,
            amount: 100
        }, { headers: marketerHeaders });
        console.log('✅ Payment Request Created:', payReq.data.data.id);

        console.log('\n✨ ALL TESTS PASSED SUCCESSFULLY! ✨');

    } catch (error: any) {
        console.error('❌ Test Failed!');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('Error:', error.message);
        }
        process.exit(1);
    }
}

runTest();
