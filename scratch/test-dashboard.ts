import { SellerService } from "../apps/backend/src/services/seller.service";

async function test() {
    const sellerId = "cmlwkm24s0001v4wqqovku4b3"; // Real seller ID
    const marketerUniqueId = "MKT_SCH9UI";
    
    console.log(`Associating ${marketerUniqueId} with seller...`);
    await SellerService.associateMarketer(sellerId, marketerUniqueId);
    
    console.log("Fetching marketers list...");
    const marketers = await SellerService.getMarketers(sellerId);
    console.log("Marketers found:", marketers.length);
    console.log(JSON.stringify(marketers, null, 2));
}

test();
