import { showUser, findByUsername, updateUser, deleteUser, login } from "../controllers/userController.js";
import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router()

router.post("/login", login)
router.get("/", authenticate, showUser)
router.get("/:username", authenticate, findByUsername)
router.put("/:username", authenticate, updateUser)
router.delete("/:username", authenticate, deleteUser)

export default router