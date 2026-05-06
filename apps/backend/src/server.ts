import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import env from "./config/env";
import { globalErrorHandler } from "./middleware/error";

// Routes
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import sellerRoutes from "./routes/seller.routes";
import marketerRoutes from "./routes/marketer.routes";
import trackRoutes from "./routes/track.routes";
import commissionRoutes from "./routes/commission.routes";
import productRoutes from "./routes/product.routes";

const app = express();

// Middleware
app.use(helmet());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(express.json());

// Global CORS (Frontend only)
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
}));

// Tracking CORS (Any origin - for external store scripts)
app.use("/api/track", cors({
    origin: true,
    credentials: true
}));

// Main Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/seller", sellerRoutes);
app.use("/api/marketer", marketerRoutes);
app.use("/api/track", trackRoutes);
app.use("/api/commission", commissionRoutes);
app.use("/api/products", productRoutes);

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.all("*", (req, res, next) => {
    res.status(404).json({ success: false, error: `Can't find ${req.originalUrl} on this server!` });
});

// Global Error Handler
app.use(globalErrorHandler);

const PORT = env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🚀 Server running in ${env.NODE_ENV} mode on port ${PORT}`);
});
