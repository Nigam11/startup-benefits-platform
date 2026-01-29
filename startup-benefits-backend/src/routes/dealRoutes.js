import express from "express";
import {
  getAllDeals,
  getDealById,
  createDeal,
} from "../controllers/dealController.js";

const router = express.Router();

/*
  GET  /deals        → list deals
  GET  /deals/:id    → single deal
  POST /deals        → create deal (manual Postman)
*/

router.get("/", getAllDeals);
router.get("/:id", getDealById);
router.post("/", createDeal);

export default router;
