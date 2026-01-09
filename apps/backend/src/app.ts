import express from "express";
import cors from "cors";
import userRoutes from "./modules/user/user.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

export default app;
