import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { ApiResponse } from "../utils/ApiResponse";

export const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    if (process.env.NODE_ENV === "development") {
        return res.status(err.statusCode).json({
            success: false,
            error: err.message,
            stack: err.stack,
            error_detail: err
        });
    }

    // Operational error: send message to client
    if (err.isOperational) {
        return res.status(err.statusCode).json(ApiResponse.error(err.message));
    }

    // Programming or other unknown error: don't leak error details
    console.error("ERROR 💥", err);
    return res.status(500).json(ApiResponse.error("Something went very wrong!"));
};
