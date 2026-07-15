import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
const router = Router();
router.post("/", productController.createProduct);
router.get("/", productController.getProducts);
export default router;
//# sourceMappingURL=product.route.js.map