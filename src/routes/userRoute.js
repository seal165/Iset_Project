import { login, showUser, updateUser } from "../controllers/userController.js";
import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router()

router.post("/login", login)
router.get("/", authenticate, showUser)
router.put("/:id", authenticate, updateUser);

export default router