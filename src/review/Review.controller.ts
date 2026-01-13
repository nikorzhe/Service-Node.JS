import { Request, Response } from "express";
import mongoose from "mongoose";
import { Review } from "./ReviewModel";
import { checkBookExists } from "../book/Book.service";

export async function createReview(req: Request, res: Response) {
    const { bookId, rating, description } = req.body;

    if (!bookId) {
        return res.status(400).json({ message: "bookId is required" });
    }


    if (!rating || !description) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const exists = await checkBookExists(bookId);
    if (!exists) {
        return res.status(404).json({ message: "Book not found" });
    }

    const review = await Review.create({
        bookId,
        rating,
        description,
    });

    res.status(201).json(review);
}

export async function getReviews(req: Request, res: Response) {
    const { entity1Id, size = "10", from = "0" } = req.query;

    if (!entity1Id) {
        return res.status(400).json({ message: "entity1Id is required" });
    }

    const bookId = entity1Id as string;

    const reviews = await Review.find({ bookId })
        .sort({ createdAt: -1 })
        .skip(Number(from))
        .limit(Number(size));

    res.json(reviews);
}

export async function getReviewCounts(req: Request, res: Response) {
    const { entity1Ids } = req.body;

    if (!Array.isArray(entity1Ids) || entity1Ids.some(id => typeof id !== 'string')) {
        return res.status(400).json({ message: "entity1Ids must be string array" });
    }

    const result = await Review.aggregate([
        { $match: { bookId: { $in: entity1Ids } } },
        {
            $group: {
                _id: "$bookId",
                count: { $sum: 1 },
            },
        },
    ]);

    const counts: Record<string, number> = {};
    entity1Ids.forEach((id: string) => (counts[id] = 0));

    result.forEach((r) => {
        counts[r._id] = r.count;
    });

    res.json(counts);
}
