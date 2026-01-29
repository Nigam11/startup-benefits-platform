import Deal from "../models/Deal.js";

/* =========================
   GET ALL DEALS
   GET /deals
   Optional Query:
   ?category=
   ?search=
========================= */
export const getAllDeals = async (req, res) => {
  try {
    const { category, search } = req.query;

    const query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const deals = await Deal.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: deals.length,
      deals,
    });
  } catch (error) {
    console.error("GET DEALS ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch deals",
    });
  }
};

/* =========================
   GET SINGLE DEAL
   GET /deals/:id
========================= */
export const getDealById = async (req, res) => {
  try {
    const { id } = req.params;

    const deal = await Deal.findById(id);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: "Deal not found",
      });
    }

    return res.status(200).json({
      success: true,
      deal,
    });
  } catch (error) {
    console.error("GET DEAL BY ID ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch deal",
    });
  }
};

/* =========================
   CREATE DEAL (MANUAL)
   POST /deals
========================= */
export const createDeal = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      isLocked,
      eligibilityRules,
      partnerInfo,
    } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      isLocked === undefined ||
      !partnerInfo
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const deal = await Deal.create({
      title,
      description,
      category,
      isLocked,
      eligibilityRules,
      partnerInfo,
    });

    return res.status(201).json({
      success: true,
      message: "Deal created successfully",
      deal,
    });
  } catch (error) {
    console.error("CREATE DEAL ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create deal",
    });
  }
};
