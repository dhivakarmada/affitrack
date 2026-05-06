import rateLimit from "express-rate-limit";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import env from "../config/env";

const limit = env.NODE_ENV === "production" ? 10 : 10000;
console.log(`[RateLimit] Tracking limit set to ${limit} per minute (Env: ${env.NODE_ENV})`);

// Rate limiting: Relaxed for development/test, strict for production
export const trackingRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: limit,
    message: {
        success: false,
        error: "Too many tracking requests, please try again after a minute"
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Simple deduplication: Prevent rapid repeated events from same IP
const lastEventCache = new Map<string, number>();

export const preventSpam = (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.headers["x-forwarded-for"]?.toString() || "unknown";
    const path = req.path;
    const productId = req.body?.product_id || req.query?.product_id || "global";
    
    // Create a specific key for this user/action/product combination
    const key = `${ip}:${path}:${productId}`;
    const now = Date.now();
    const lastTime = lastEventCache.get(key);

    if (lastTime && now - lastTime < 2000) {
        return res.status(200).json({ success: true, message: "Duplicate event ignored" });
    }

    lastEventCache.set(key, now);

    // Cleanup cache occasionally
    if (lastEventCache.size > 1000) {
        const threshold = now - 10000;
        for (const [key, value] of lastEventCache.entries()) {
            if (value < threshold) lastEventCache.delete(key);
        }
    }

    next();
};
