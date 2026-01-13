import express from "express";
import reviewRouter from "../review/Review.router";

const router = express.Router();


router.use("/reviews", reviewRouter);

export default router;
