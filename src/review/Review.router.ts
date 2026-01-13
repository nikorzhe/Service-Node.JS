import { Router } from "express";
import {createReview, getReviews, getReviewCounts,} from "./Review.controller";

const router = Router();

router.post("/review", createReview);
router.get("/review", getReviews);
router.post("/review/_counts", getReviewCounts);

export default router;
