import mongoose, {Schema} from "mongoose";

export interface BookData {
    _id: mongoose.Types.ObjectId;
    title : string;
    yearPublished : number;
    description : string;
    authorId: mongoose.Types.ObjectId;
    createdAt : Date;
    updatedAt: Date;
}

export const bookSchema = new Schema({
    title: {
        required: true,
        type: String,
    },

    yearPublished: {
        required: true,
        type: Number,
    },

    description: {
        required: true,
        type: String,
    },

    authorId: {
        required: true,
        type: Schema.Types.ObjectId,
        ref: "Author",
    },
},
    {
        timestamps: true,
    })

const book = mongoose.model('Book', bookSchema);

