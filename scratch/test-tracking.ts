import axios from "axios";

async function testTracking() {
    const API_URL = "http://localhost:3001/api";
    const productId = "cmlwkm24u0005v4wqa7v1b8z9"; // Tones Fashion
    const marketerId = "MKT_SCH9UI"; // john
    
    console.log("--- STARTING TRACKING TEST ---");
    
    try {
        // 1. Visit Link
        console.log("1. Simulating visit...");
        const visitRes = await axios.get(`${API_URL}/track/visit?product_id=${productId}&marketer_id=${marketerId}`, {
            withCredentials: true
        });
        console.log("Visit Response:", visitRes.data);
        
        // Extract cookie manually since axios doesn't handle them automatically like a browser
        const cookies = visitRes.headers['set-cookie'];
        console.log("Cookies set:", cookies);
        
        const cookieHeader = cookies?.map(c => c.split(';')[0]).join('; ');
        
        // 2. Add to Cart
        console.log("\n2. Simulating add to cart...");
        const atcRes = await axios.post(`${API_URL}/track/add_to_cart`, 
            { product_id: productId },
            { headers: { Cookie: cookieHeader } }
        );
        console.log("ATC Response:", atcRes.data);
        
        // 3. Purchase
        console.log("\n3. Simulating purchase...");
        const orderId = `TEST-${Date.now()}`;
        const purchaseRes = await axios.post(`${API_URL}/track/purchase`, 
            { product_id: productId, order_id: orderId, amount: 1005 },
            { headers: { Cookie: cookieHeader } }
        );
        console.log("Purchase Response:", purchaseRes.data);
        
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
