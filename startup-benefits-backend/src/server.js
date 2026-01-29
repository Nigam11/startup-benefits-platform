import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5001;
const HOST = "0.0.0.0";

/* Connect Database */
connectDB();

/* Start Server */
app.listen(PORT, HOST, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
