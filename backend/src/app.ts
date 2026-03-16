import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.route";
import userRoutes from "./routes/user.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);

export default app;