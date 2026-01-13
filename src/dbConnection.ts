import mongoose from "mongoose";

export const connectionToDb = async (mongoUri: string)
    : Promise<void> => {
    mongoose.connection.on("connecting", () => {
        console.log("MongoDB is connecting");
    });

    mongoose.connection.once("connected", () => {
        console.log("MongoDB Connected");
    });

    mongoose.connection.on("disconnected", () => {
        console.log("MongoDB disconnected");
    })

    mongoose.connection.on("error", (err) => {
        console.log("MongoDB connection error");
    })

    try {
        await mongoose.connect(mongoUri);
    } catch (error) {
        console.log("Invalid URI for connecting to MongoDB");
    }
}