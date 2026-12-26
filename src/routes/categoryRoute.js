import { addCategory, showCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js";
import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router()

router.post("/", authenticate, addCategory)
router.get("/", authenticate, showCategory)
router.put("/:id", authenticate, updateCategory)
router.delete("/:id", authenticate, deleteCategory)

export default router