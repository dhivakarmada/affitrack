import { Request, Response, NextFunction } from "express";
import * as tokenUtils from "../utils/token";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return next(new AppError("You are not logged in! Please log in to get access.", 401));
    }

    try {
        const decoded = tokenUtils.verifyAccessToken(token);

        const currentUser = await prisma.user.findUnique({
            where: { id: decoded.id },
        });

        if (!currentUser) {
            return next(new AppError("The user belonging to this token no longer exists.", 401));
        }

        if (currentUser.status === "blocked") {
            return next(new AppError("Your account has been blocked. Please contact support.", 403));
        }

        // Update session last active if session tracking is active
        // (Optional: can be moved to a separate middleware)
        await prisma.session.updateMany({
            where: { userId: currentUser.id, lastActive: { lt: new Date() } },
            data: { lastActive: new Date() }
        });

        req.user = currentUser;
        next();
    } catch (error) {
        return next(new AppError("Invalid or expired token. Please log in again!", 401));
    }
};

export const restrictTo = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!roles.map(r => r.toUpperCase()).includes(req.user.role.toUpperCase())) {
            return next(new AppError("You do not have permission to perform this action", 403));
        }
        next();
    };
};
