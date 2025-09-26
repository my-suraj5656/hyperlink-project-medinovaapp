import express from "express";
import authController from "../Controller/authController.js";
const router = express.Router();

// signup
router.post("/signup", authController.signup);

// login
router.post("/login", authController.login);

// encryption
router.post("/encrypt", authController.encrypt);

export default router;
