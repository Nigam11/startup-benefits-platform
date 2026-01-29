import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import dealRoutes from "./routes/dealRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";

const app = express();

/* =======================
   Middlewares
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   Routes
======================= */
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/deals", dealRoutes);     // ✅ Deals only
app.use("/claims", claimRoutes);   // ✅ Claims isolated

/* =======================
   Health Check
======================= */
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Startup Benefits Backend is running 🚀",
  });
});

/* =======================
   404 Handler
======================= */
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
