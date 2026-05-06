import { Router } from "express";
import { ProductController } from "../controllers/ProductController";
import { authMiddleware, roleMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, ProductController.getAll);
router.get("/:id", ProductController.getOne); // Public endpoint for tracking
router.post("/", authMiddleware, roleMiddleware(["SELLER"]), ProductController.create);
router.put("/:id", authMiddleware, roleMiddleware(["SELLER"]), ProductController.update);
router.delete("/:id", authMiddleware, roleMiddleware(["SELLER"]), ProductController.delete);

export default router;
