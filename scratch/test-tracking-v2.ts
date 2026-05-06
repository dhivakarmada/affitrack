import axios from "axios";
import { execSync } from "child_process";

async function testTracking() {
    const API_URL = "http://localhost:3001/api";
    const DB_PATH = "infrastructure/database/prisma/dev.db";
    
    // Get a real product ID from DB
    const productId = execSync(`sqlite3 ${DB_PATH} "SELECT id FROM products LIMIT 1;"`).toString().trim();
    const marketerId = "MKT_SCH9UI"; // john
    
    console.log(`--- STARTING TRACKING TEST (Product: ${productId}) ---`);
    
    try {
        // 1. Visit Link
        console.log("1. Simulating visit...");
        const visitRes = await axios.get(`${API_URL}/track/visit?product_id=${productId}&marketer_id=${marketerId}`);
        console.log("Visit Response:", visitRes.data);
        
        // Extract cookie
        const cookies = visitRes.headers['set-cookie'];
        const cookieHeader = cookies?.map(c => c.split(';')[0]).join('; ');
        console.log("Cookie header:", cookieHeader);

        // Check if visit record exists
        const visitsCount = execSync(`sqlite3 ${DB_PATH} "SELECT COUNT(*) FROM visits WHERE product_id='${productId}';"`).toString().trim();
        console.log("Visits in DB for this product:", visitsCount);
        
        // 2. Add to Cart
        console.log("\n2. Simulating add to cart...");
        const atcRes = await axios.post(`${API_URL}/track/add_to_cart`, 
            { product_id: productId },
            { headers: { Cookie: cookieHeader } }
        );
        console.log("ATC Response:", atcRes.data);
        
        const atcCount = execSync(`sqlite3 ${DB_PATH} "SELECT COUNT(*) FROM add_to_cart WHERE product_id='${productId}';"`).toString().trim();
        console.log("ATCs in DB for this product:", atcCount);
        
        // 3. Purchase
        console.log("\n3. Simulating purchase...");
        const orderId = `TEST-${Date.now()}`;
        const purchaseRes = await axios.post(`${API_URL}/track/purchase`, 
            { product_id: productId, order_id: orderId, amount: 1000 },
            { headers: { Cookie: cookieHeader } }
        );
        console.log("Purchase Response:", purchaseRes.data);
        
        const purchaseCount = execSync(`sqlite3 ${DB_PATH} "SELECT COUNT(*) FROM purchases WHERE product_id='${productId}';"`).toString().trim();
        console.log("Purchases in DB for this product:", purchaseCount);
        
        console.log("\n--- TEST COMPLETED ---");
    } catch (error: any) {
        console.error("\n--- TEST FAILED ---");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        } else {
            console.error("Error:", error.message);
        }
    }
}

testTracking();
