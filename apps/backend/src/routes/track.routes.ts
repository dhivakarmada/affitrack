import { Router } from "express";
import * as trackController from "../controllers/track.controller";
import { validate } from "../middleware/validate";
import { trackingRateLimiter, preventSpam } from "../middleware/fraud";
import { z } from "zod";

const router = Router();

// Apply fraud protection to all tracking endpoints
router.use(trackingRateLimiter);
router.use(preventSpam);

const visitSchema = z.object({
    query: z.object({
        product_id: z.string().optional(),
        marketer_id: z.string().optional(),
        ref: z.string().optional(),
        aff_id: z.string().optional(),
    }).refine(data => data.marketer_id || data.ref || data.aff_id, {
        message: "At least one of marketer_id, ref, or aff_id is required"
    })
});

const atcSchema = z.object({
    body: z.object({
        product_id: z.string(),
    })
});

const purchaseSchema = z.object({
    body: z.object({
        product_id: z.string(),
        order_id: z.string(),
        amount: z.number().positive(),
    })
});

router.get("/visit", validate(visitSchema), trackController.trackVisit);
router.get("/l/:code", trackController.handleRedirect);
router.get("/pixel.js", trackController.servePixel);
router.post("/add_to_cart", validate(atcSchema), trackController.trackAddToCart);
router.post("/purchase", validate(purchaseSchema), trackController.trackPurchase);

export default router;
