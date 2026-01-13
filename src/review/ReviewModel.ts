import mongoose, {Schema} from "mongoose"

export interface ReviewModel {
    _id : mongoose.Types.ObjectId;
    bookId: mongoose.Types.ObjectId;
    rating: number;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export const reviewSchema = new Schema({

    bookId: {
        required: true,
        type: String,
    },

    rating: {
        required: true,
        type: Number,
        min : 1,
        max : 10,
    },

    description: {
        required: true,
        type: String,
    },

},
    {
        timestamps: true,
    })

export const Review = mongoose.model("Review", reviewSchema);