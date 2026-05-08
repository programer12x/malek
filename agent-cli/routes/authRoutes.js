import express from "express";
import { accessVault } from "../controllers/authController.js";

const router = express.Router();

router.post("/vault", accessVault);

export default router;