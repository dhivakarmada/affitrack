import { Router } from "express";
import * as marketerController from "../controllers/marketer.controller";
import { protect, restrictTo } from "../middleware/auth";

const router = Router();

router.use(protect);
router.use(restrictTo("MARKETER"));

router.get("/dashboard", marketerController.getDashboard);
router.get("/products", marketerController.getProducts);
router.get("/products/:id", marketerController.getProductDetail);
router.get("/commissions", marketerController.getCommissions);
router.get("/performance", marketerController.getPerformanceData);
router.get("/affiliate-links", marketerController.getAffiliateLinks);
router.post("/withdraw", marketerController.createWithdrawRequest);
router.get("/withdraw-requests", marketerController.getWithdrawRequests);
router.post("/sellers/associate", marketerController.associateSeller);

export default router;
