import { NextFunction, Request, Response } from "express";
import { CommissionService } from "../services/commission.service";
import { ApiResponse } from "../utils/ApiResponse";

export const getHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const history = await CommissionService.getHistory(req.user.id, req.user.role);
        res.json(ApiResponse.success(history));
    } catch (error) {
        next(error);
    }
};

export const markAsPaid = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { ids } = req.body;
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json(ApiResponse.error("Invalid IDs provided"));
        }
        await CommissionService.markAsPaid(ids);
        res.json(ApiResponse.success(null, "Commissions marked as paid"));
    } catch (error) {
        next(error);
    }
};

export const calculatePreview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // This is a simulation/preview endpoint
        const { marketerId, productId, amount } = req.body;
        // We don't save anything here, just preview
        // For now, satisfy with a mock or minimal logic
        res.json(ApiResponse.success({ preview: "Calculation logic simulated" }));
    } catch (error) {
        next(error);
    }
};
