import express from "express";
import reviewRoutes from "./review/Review.router";

const app = express();
app.use(express.json());
app.use("/api", reviewRoutes);

export default app;

