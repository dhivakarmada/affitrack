import { NextFunction, Request, Response } from "express";
import { SellerService } from "../services/seller.service";
import { ApiResponse } from "../utils/ApiResponse";

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await SellerService.createProduct(req.user.id, req.body);
        res.status(201).json(ApiResponse.success(product, "Product created successfully"));
    } catch (error) {
        next(error);
    }
};

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await SellerService.getProducts(req.user.id);
        res.json(ApiResponse.success(products));
    } catch (error) {
        next(error);
    }
};

export const getProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await SellerService.getProduct(req.params.id, req.user.id);
        res.json(ApiResponse.success(product));
    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await SellerService.updateProduct(req.params.id, req.user.id, req.body);
        res.json(ApiResponse.success(product, "Product updated successfully"));
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await SellerService.deleteProduct(req.params.id, req.user.id);
        res.json(ApiResponse.success(null, "Product deleted successfully"));
    } catch (error) {
        next(error);
    }
};

export const getAnalyticsOverview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const analytics = await SellerService.getAnalyticsOverview(req.user.id);
        res.json(ApiResponse.success(analytics));
    } catch (error) {
        next(error);
    }
};

export const getMarketers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const marketers = await SellerService.getMarketers(req.user.id);
        res.json(ApiResponse.success(marketers));
    } catch (error) {
        next(error);
    }
};

export const getAnalyticsData = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await SellerService.getAnalyticsData(req.user.id);
        res.json(ApiResponse.success(data));
    } catch (error) {
        next(error);
    }
};

export const getMarketerStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stats = await SellerService.getMarketerStats(req.user.id);
        res.json(ApiResponse.success(stats));
    } catch (error) {
        next(error);
    }
};

export const generateAffiliateLink = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { productId, marketerId } = req.body;
        const link = await SellerService.generateAffiliateLink(req.user.id, productId, marketerId);
        res.status(201).json(ApiResponse.success(link, "Affiliate link generated successfully"));
    } catch (error) {
        next(error);
    }
};

export const associateMarketer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { marketerId } = req.body;
        const marketer = await SellerService.associateMarketer(req.user.id, marketerId);
        res.json(ApiResponse.success(marketer, "Marketer associated successfully"));
    } catch (error) {
        next(error);
    }
};

export const getAffiliateLinks = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const links = await SellerService.getAffiliateLinks(req.user.id);
        res.json(ApiResponse.success(links));
    } catch (error) {
        next(error);
    }
};

export const getPaymentRequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const requests = await SellerService.getPaymentRequests(req.user.id);
        res.json(ApiResponse.success(requests));
    } catch (error) {
        next(error);
    }
};

export const updatePaymentRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { status, note } = req.body;
        const request = await SellerService.updatePaymentRequest(req.params.id, req.user.id, status, note);
        res.json(ApiResponse.success(request, "Payment request updated"));
    } catch (error) {
        next(error);
    }
};

export const removeMarketer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await SellerService.removeMarketer(req.user.id, req.params.id);
        res.json(ApiResponse.success(null, "Marketer removed successfully"));
    } catch (error) {
        next(error);
    }
};
