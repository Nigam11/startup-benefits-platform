import mongoose from "mongoose";

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    isLocked: {
      type: Boolean,
      default: false,
    },

    eligibilityRules: {
      type: String,
      default: "",
    },

    partnerInfo: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Deal = mongoose.model("Deal", dealSchema);

export default Deal;
