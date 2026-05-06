import { Router } from "express";
import * as commissionController from "../controllers/commission.controller";
import { protect, restrictTo } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { z } from "zod";

const router = Router();

router.use(protect);

const markPaidSchema = z.object({
    body: z.object({
        ids: z.array(z.string()).nonempty(),
    })
});

router.get("/history", commissionController.getHistory);
router.post("/mark-paid", restrictTo("ADMIN", "SELLER"), validate(markPaidSchema), commissionController.markAsPaid);

export default router;
