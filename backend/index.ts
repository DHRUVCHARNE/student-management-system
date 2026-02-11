import express from "express";
import dotenv from "dotenv";
import studentRoutes from "./routes/student.routes";
import { connectDB } from "./utils/dbConfig";
import morgan from "morgan";
import { errorHandler } from "./middleware/errorHandler";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(cors({
  origin: true,          // allow all origins (safe for dev)
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

const logger = morgan("tiny");
app.use(express.json());
app.use(logger);

app.use("/api/students", studentRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
