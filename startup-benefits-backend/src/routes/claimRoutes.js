import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { claimDeal } from "../controllers/claimController.js";

const router = express.Router();

/*
  POST /claims/:id
  Claim a deal (protected)
*/
router.post("/:id", authMiddleware, claimDeal);

export default router;
