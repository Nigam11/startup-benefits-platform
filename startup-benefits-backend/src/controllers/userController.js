import Claim from "../models/Claim.js";

/* =========================
   GET USER CLAIMS
   GET /user/claims
========================= */
export const getUserClaims = async (req, res) => {
  try {
    const userId = req.user._id;

    const claims = await Claim.find({ userId })
      .populate("dealId", "title category isLocked")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: claims.length,
      claims: claims.map((claim) => ({
        id: claim._id,
        status: claim.status,
        createdAt: claim.createdAt,
        deal: claim.dealId,
      })),
    });
  } catch (error) {
    console.error("GET USER CLAIMS ERROR 👉", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user claims",
    });
  }
};
