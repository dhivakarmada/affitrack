import { Router } from "express";
import * as sellerController from "../controllers/seller.controller";
import { protect, restrictTo } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { z } from "zod";

const router = Router();

router.use(protect);
router.use(restrictTo("SELLER"));

const productSchema = z.object({
    body: z.object({
        name: z.string().min(1),
        description: z.string().optional().default(""),
        price: z.number().min(0).optional().default(0),
        imageUrl: z.string().url().optional().or(z.literal("")),
        websiteUrl: z.string().url().optional().or(z.literal("")),
        commissionType: z.enum(["none", "percent", "flat"]).optional().default("none"),
        commissionValue: z.number().min(0).optional(),
    })
});

router.post("/products", validate(productSchema), sellerController.createProduct);
router.get("/products", sellerController.getProducts);
router.get("/products/:id", sellerController.getProduct);
router.put("/products/:id", validate(productSchema), sellerController.updateProduct);
router.delete("/products/:id", sellerController.deleteProduct);
router.get("/analytics/overview", sellerController.getAnalyticsOverview);
router.get("/analytics/data", sellerController.getAnalyticsData);
router.get("/analytics/marketer-stats", sellerController.getMarketerStats);
router.get("/marketers", sellerController.getMarketers);
router.post("/affiliate-link", sellerController.generateAffiliateLink);
router.get("/affiliate-links", sellerController.getAffiliateLinks);
router.post("/marketers/associate", sellerController.associateMarketer);
router.delete("/marketers/:id", sellerController.removeMarketer);
router.get("/payment-requests", sellerController.getPaymentRequests);
router.patch("/payment-requests/:id", sellerController.updatePaymentRequest);

export default router;
