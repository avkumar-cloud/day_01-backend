import * as adminController from "./../controllers/adminController.ts"
import express from "express";

const router = express();

router.get("/products", adminController.getPendingProducts);
router.patch("/products/:id/approve", adminController.approveProduct)
router.delete("/products/:id/reject/", adminController.rejectProduct)

export default router