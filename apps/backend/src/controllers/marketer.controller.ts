import { NextFunction, Request, Response } from "express";
import { MarketerService } from "../services/marketer.service";
import { ApiResponse } from "../utils/ApiResponse";

export const getDashboard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const dashboard = await MarketerService.getDashboard(req.user.id);
        res.json(ApiResponse.success(dashboard));
    } catch (error) {
        next(error);
    }
};

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await MarketerService.getProducts(req.user.id);
        res.json(ApiResponse.success(products));
    } catch (error) {
        next(error);
    }
};

export const getPerformanceData = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await MarketerService.getPerformanceData(req.user.id);
        res.json(ApiResponse.success(data));
    } catch (error) {
        next(error);
    }
};

export const getCommissions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const commissions = await MarketerService.getCommissions(req.user.id);
        res.json(ApiResponse.success(commissions));
    } catch (error) {
        next(error);
    }
};
export const getProductDetail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await MarketerService.getProduct(req.user.id, req.params.id);
        res.json(ApiResponse.success(product));
    } catch (error) {
        next(error);
    }
};

export const getAffiliateLinks = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const links = await MarketerService.getAffiliateLinks(req.user.id);
        res.json(ApiResponse.success(links));
    } catch (error) {
        next(error);
    }
};

export const createWithdrawRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { sellerId, seller_id, amount } = req.body;
        const targetSellerId = sellerId || seller_id;
        
        if (!targetSellerId) {
            return res.status(400).json(ApiResponse.error("sellerId or seller_id is required"));
        }

        const request = await MarketerService.createWithdrawRequest(req.user.id, targetSellerId, amount);
        res.status(201).json(ApiResponse.success(request, "Withdrawal request sent"));
    } catch (error) {
        next(error);
    }
};

export const getWithdrawRequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const requests = await MarketerService.getWithdrawRequests(req.user.id);
        res.json(ApiResponse.success(requests));
    } catch (error) {
        next(error);
    }
};

export const associateSeller = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { seller_id } = req.body;
        const result = await MarketerService.associateSeller(req.user.id, seller_id);
        res.json(ApiResponse.success(result, "Seller associated successfully"));
    } catch (error) {
        next(error);
    }
};
