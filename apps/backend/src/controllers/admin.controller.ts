import { NextFunction, Request, Response } from "express";
import { AdminService } from "../services/admin.service";
import { ApiResponse } from "../utils/ApiResponse";

export const getSellers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const sellers = await AdminService.getSellers();
        res.json(ApiResponse.success(sellers));
    } catch (error) {
        next(error);
    }
};

export const getMarketers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const marketers = await AdminService.getMarketers();
        res.json(ApiResponse.success(marketers));
    } catch (error) {
        next(error);
    }
};

export const updateUserStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const user = await AdminService.updateUserStatus(id, status);
        res.json(ApiResponse.success(user, "User status updated successfully"));
    } catch (error) {
        next(error);
    }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await AdminService.createUser(req.body);
        res.status(201).json(ApiResponse.success(user, "User created successfully"));
    } catch (error) {
        next(error);
    }
};

export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await AdminService.getAllProducts();
        res.json(ApiResponse.success(products));
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await AdminService.deleteProduct(req.params.id);
        res.json(ApiResponse.success(null, "Product deleted successfully"));
    } catch (error) {
        next(error);
    }
};

export const getCommissions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const commissions = await AdminService.getCommissions(req.query);
        res.json(ApiResponse.success(commissions));
    } catch (error) {
        next(error);
    }
};

export const markAsPaid = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { ids } = req.body;
        await AdminService.markCommissionsAsPaid(ids);
        res.json(ApiResponse.success(null, "Commissions marked as paid"));
    } catch (error) {
        next(error);
    }
};

export const getPlatformAnalytics = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const analytics = await AdminService.getPlatformAnalytics();
        res.json(ApiResponse.success(analytics));
    } catch (error) {
        next(error);
    }
};

export const getFraudLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const logs = await AdminService.getFraudLogs();
        res.json(ApiResponse.success(logs));
    } catch (error) {
        next(error);
    }
};

export const getSecurityLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const logs = await AdminService.getSecurityLogs();
        res.json(ApiResponse.success(logs));
    } catch (error) {
        next(error);
    }
};

export const getSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const settings = await AdminService.getSettings();
        res.json(ApiResponse.success(settings));
    } catch (error) {
        next(error);
    }
};

export const updateSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const settings = await AdminService.updateSettings(req.body);
        res.json(ApiResponse.success(settings, "Settings updated successfully"));
    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await AdminService.deleteUser(req.params.id);
        res.json(ApiResponse.success(null, "User deleted successfully"));
    } catch (error) {
        next(error);
    }
};

export const getDashboardOverview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const overview = await AdminService.getDashboardOverview();
        res.json(ApiResponse.success(overview));
    } catch (error) {
        next(error);
    }
};

export const getEventLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const type = req.query.type as string | undefined;
        const logs = await AdminService.getEventLogs(type);
        res.json(ApiResponse.success(logs));
    } catch (error) {
        next(error);
    }
};

// --- Subscription Plans ---

export const getSubscriptionPlans = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const plans = await AdminService.getSubscriptionPlans();
        res.json(ApiResponse.success(plans));
    } catch (error) {
        next(error);
    }
};

export const createSubscriptionPlan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const plan = await AdminService.createSubscriptionPlan(req.body);
        res.status(201).json(ApiResponse.success(plan, "Subscription plan created"));
    } catch (error) {
        next(error);
    }
};

export const updateSubscriptionPlan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const plan = await AdminService.updateSubscriptionPlan(req.params.id, req.body);
        res.json(ApiResponse.success(plan, "Subscription plan updated"));
    } catch (error) {
        next(error);
    }
};

export const deleteSubscriptionPlan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await AdminService.deleteSubscriptionPlan(req.params.id);
        res.json(ApiResponse.success(null, "Subscription plan deleted"));
    } catch (error) {
        next(error);
    }
};

// --- Link Tracking Logs ---

export const getTrackingLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 50;
        const logs = await AdminService.getTrackingLogs(page, limit);
        res.json(ApiResponse.success(logs));
    } catch (error) {
        next(error);
    }
};
