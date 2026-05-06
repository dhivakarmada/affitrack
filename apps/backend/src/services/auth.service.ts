import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import * as tokenUtils from "../utils/token";
import env from "../config/env";
import { parseUserAgent } from "../utils/deviceParser";

export class AuthService {
    static async register(data: any) {
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            throw new AppError("Email already in use", 400);
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const role = data.role.toLowerCase();

        // Auto-generate unique IDs
        const marketerId = role === "marketer"
            ? `MKT_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
            : undefined;
        
        const sellerId = role === "seller"
            ? `SEL_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
            : undefined;

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: role as any,
                ...(marketerId ? { marketerId } : {}),
                ...(sellerId ? { sellerId } : {}),
            },
        });

        return this.generateAuthResponse(user);
    }

    static async login(data: any, requestInfo: { ip?: string; userAgent?: string }) {
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user || !(await bcrypt.compare(data.password, user.password))) {
            throw new AppError("Incorrect email or password", 401);
        }

        if (user.status === "blocked") {
            throw new AppError("Your account has been blocked. Please contact support.", 403);
        }

        // Capture Session
        const device = parseUserAgent(requestInfo.userAgent);
        await prisma.session.create({
            data: {
                userId: user.id,
                ipAddress: requestInfo.ip,
                userAgent: requestInfo.userAgent,
                device: `${device.os} - ${device.browser}`,
            },
        });

        return this.generateAuthResponse(user);
    }

    static async refreshToken(refreshToken: string) {
        try {
            const decoded = tokenUtils.verifyRefreshToken(refreshToken);

            const storedToken = await prisma.refreshToken.findUnique({
                where: { token: refreshToken },
                include: { user: true },
            });

            if (!storedToken || storedToken.expiresAt < new Date()) {
                if (storedToken) await prisma.refreshToken.delete({ where: { id: storedToken.id } });
                throw new AppError("Invalid or expired refresh token", 401);
            }

            // Rotate Token: Delete old, create new
            await prisma.refreshToken.delete({ where: { id: storedToken.id } });

            return this.generateAuthResponse(storedToken.user);
        } catch (error) {
            throw new AppError("Invalid refresh token", 401);
        }
    }

    static async logout(refreshToken: string) {
        await prisma.refreshToken.deleteMany({
            where: { token: refreshToken },
        });
    }

    static async forgotPassword(email: string) {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            // Don't leak email existence, but don't send anything
            return;
        }

        const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

        await prisma.passwordReset.create({
            data: {
                userId: user.id,
                token: resetToken,
                expiresAt,
            },
        });

        // In a real app, send email here. For now, we'll just return it for testing.
        return resetToken;
    }

    static async resetPassword(data: any) {
        const reset = await prisma.passwordReset.findUnique({
            where: { token: data.reset_token },
            include: { user: true },
        });

        if (!reset || reset.expiresAt < new Date()) {
            throw new AppError("Invalid or expired reset token", 400);
        }

        const hashedPassword = await bcrypt.hash(data.new_password, 12);

        await prisma.user.update({
            where: { id: reset.userId },
            data: { password: hashedPassword },
        });

        await prisma.passwordReset.delete({ where: { id: reset.id } });
    }

    private static async generateAuthResponse(user: any) {
        const payload = { id: user.id, role: user.role };
        const accessToken = tokenUtils.signAccessToken(payload);
        const refreshToken = tokenUtils.signRefreshToken(payload);

        // Store refresh token
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

        // Optional: Cleanup old expired or excessive tokens for this user
        await prisma.refreshToken.deleteMany({
            where: {
                OR: [
                    { expiresAt: { lt: new Date() } },
                    { userId: user.id } // For single-session enforcement, or just keep it and only delete expired
                ]
            }
        });

        await prisma.refreshToken.create({
            data: {
                userId: user.id,
                token: refreshToken,
                expiresAt,
            },
        });

        return {
            token: accessToken,
            refresh_token: refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                marketerId: user.marketerId || undefined,
                sellerId: user.sellerId || undefined,
            },
        };
    }

    static async getUserById(id: string) {
        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                marketerId: true,
                sellerId: true,
            },
        });
        if (!user) throw new AppError("User not found", 404);
        return user;
    }
}
