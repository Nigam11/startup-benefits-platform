import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getUserClaims } from "../controllers/userController.js";

const router = express.Router();

/* Get logged-in user claims (Dashboard) */
router.get("/claims", authMiddleware, getUserClaims);

/* Profile route (already working) */
router.get("/profile", authMiddleware, (req, res) => {
  return res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      startupName: req.user.startupName,
      isVerified: req.user.isVerified,
      createdAt: req.user.createdAt,
    },
  });
});

export default router;
