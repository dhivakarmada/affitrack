import { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { ApiResponse } from "../utils/ApiResponse";

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await AuthService.register(req.body);
        res.status(201).json(ApiResponse.success(result, "User registered successfully"));
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await AuthService.login(req.body, {
            ip: req.ip,
            userAgent: req.headers["user-agent"],
        });
        res.status(200).json(ApiResponse.success(result, "Login successful"));
    } catch (error) {
        next(error);
    }
};

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refresh_token } = req.body;
        if (!refresh_token) {
            return res.status(400).json(ApiResponse.error("Refresh token is required"));
        }
        const result = await AuthService.refreshToken(refresh_token);
        res.status(200).json(ApiResponse.success(result, "Token refreshed successfully"));
    } catch (error) {
        next(error);
    }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refresh_token } = req.body;
        if (refresh_token) {
            await AuthService.logout(refresh_token);
        }
        res.status(200).json(ApiResponse.success(null, "Logged out successfully"));
    } catch (error) {
        next(error);
    }
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body;
        const resetToken = await AuthService.forgotPassword(email);

        // In production, this would be sent via email. 
        // For this build, we return it so the user can see it in the response/logs.
        res.status(200).json(ApiResponse.success({ resetToken }, "Password reset link sent (Check logs)"));
    } catch (error) {
        next(error);
    }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await AuthService.resetPassword(req.body);
        res.status(200).json(ApiResponse.success(null, "Password reset successfully"));
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await AuthService.getUserById(req.user.id);
        res.status(200).json(ApiResponse.success(user));
    } catch (error) {
        next(error);
    }
};
