import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/auth.utils";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        role: "SELLER" | "MARKETER";
        email: string;
    };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyToken(token) as any;

    if (!payload) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }

    req.user = payload;
    next();
};

export const roleMiddleware = (allowedRoles: ("SELLER" | "MARKETER")[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !allowedRoles.map(r => r.toUpperCase()).includes(req.user.role.toUpperCase())) {
            return res.status(403).json({ error: "Unauthorized access" });
        }
        next();
    };
};
