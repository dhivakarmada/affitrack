import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { validate } from "../middleware/validate";
import { protect } from "../middleware/auth";
import { z } from "zod";

const router = Router();

const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(["seller", "marketer"]),
    }),
});

const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});

const refreshSchema = z.object({
    body: z.object({
        refresh_token: z.string(),
    }),
});

const forgotSchema = z.object({
    body: z.object({
        email: z.string().email(),
    }),
});

const resetSchema = z.object({
    body: z.object({
        reset_token: z.string(),
        new_password: z.string().min(6),
    }),
});

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post("/refresh", validate(refreshSchema), authController.refresh);
router.get("/me", protect, authController.getMe);
router.post("/logout", validate(refreshSchema), authController.logout);
router.post("/forgot-password", validate(forgotSchema), authController.forgotPassword);
router.post("/reset-password", validate(resetSchema), authController.resetPassword);

export default router;
