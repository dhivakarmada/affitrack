import { Router } from "express";
import * as adminController from "../controllers/admin.controller";
import { protect, restrictTo } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { z } from "zod";

const router = Router();

router.use(protect);
router.use(restrictTo("admin")); // Schema enum is lowercase now

const userStatusSchema = z.object({
    body: z.object({
        status: z.enum(["active", "blocked"]),
    }),
});

const createUserSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(["seller", "marketer"]),
    }),
});

const markPaidSchema = z.object({
    body: z.object({
        ids: z.array(z.string()).nonempty(),
    }),
});

const settingsSchema = z.object({
    body: z.object({
        globalCommissionRate: z.number().min(0).max(1).optional(),
        cookieLifespanDays: z.number().min(1).optional(),
        loginAttemptsLimit: z.number().min(1).optional(),
        sessionTimeoutMins: z.number().min(1).optional(),
    }),
});

// Users
router.get("/users/sellers", adminController.getSellers);
router.get("/users/marketers", adminController.getMarketers);
router.post("/users", validate(createUserSchema), adminController.createUser);
router.patch("/users/:id/status", validate(userStatusSchema), adminController.updateUserStatus);
router.delete("/users/:id", adminController.deleteUser);

// Products
router.get("/products", adminController.getAllProducts);
router.delete("/products/:id", adminController.deleteProduct);

// Commissions & Payouts
router.get("/commissions", adminController.getCommissions);
router.post("/commissions/mark-paid", validate(markPaidSchema), adminController.markAsPaid);

// Analytics & Logs
router.get("/analytics/overview", adminController.getDashboardOverview);
router.get("/analytics/platform", adminController.getPlatformAnalytics);
router.get("/logs/events", adminController.getEventLogs);
router.get("/logs/fraud", adminController.getFraudLogs);
router.get("/logs/security", adminController.getSecurityLogs);

// Settings
router.get("/settings", adminController.getSettings);
router.patch("/settings", validate(settingsSchema), adminController.updateSettings);

// Subscription Plans
router.get("/plans", adminController.getSubscriptionPlans);
router.post("/plans", adminController.createSubscriptionPlan);
router.put("/plans/:id", adminController.updateSubscriptionPlan);
router.delete("/plans/:id", adminController.deleteSubscriptionPlan);

// Link Tracking Logs
router.get("/tracking-logs", adminController.getTrackingLogs);

export default router;

