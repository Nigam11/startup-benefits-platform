import Deal from "../models/Deal.js";
import Claim from "../models/Claim.js";

/* =========================
   CLAIM DEAL
   POST /claims/:id
========================= */
export const claimDeal = async (req, res) => {
  try {
    // 🔹 Trim deal ID to avoid newline / space issues
    const dealId = req.params.id.trim();

    // 1️⃣ Check deal exists
    const deal = await Deal.findById(dealId);
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: "Deal not found",
      });
    }

    // 2️⃣ Locked deal + verification check
    if (deal.isLocked && !req.user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "You must be verified to claim this deal",
      });
    }

    // 3️⃣ Prevent duplicate claim
    const existingClaim = await Claim.findOne({
      userId: req.user._id,
      dealId: deal._id,
    });

    if (existingClaim) {
      return res.status(400).json({
        success: false,
        message: "You have already claimed this deal",
      });
    }

    // 4️⃣ Create claim (MATCHING SCHEMA)
    const claim = await Claim.create({
      userId: req.user._id,
      dealId: deal._id,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Deal claimed successfully",
      claim,
    });
  } catch (error) {
    console.error("CLAIM DEAL ERROR 👉", error);

    return res.status(500).json({
      success: false,
      message: "Failed to claim deal",
    });
  }
};
