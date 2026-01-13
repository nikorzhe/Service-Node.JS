import mongoose, {Schema} from "mongoose";

export interface AuthorModel {
    _id: mongoose.Types.ObjectId;
    name: string;
    lastname: string;
    createdAt: Date;
    updatedAt: Date;
}

export const authorSchema = new Schema({
    name : {
        required: true,
        type: String,
    },

    lastname: {
        required: true,
        type: String,
    },

},
    {
        timestamps: true,
    })

const author = mongoose.model("Author", authorSchema);