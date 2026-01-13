"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectionToDb = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const connectionToDb = (mongoUri) => __awaiter(void 0, void 0, void 0, function* () {
    mongoose_1.default.connection.on("connecting", () => {
        console.log("MongoDB is connecting");
    });
    mongoose_1.default.connection.once("connected", () => {
        console.log("MongoDB Connected");
    });
    mongoose_1.default.connection.on("disconnected", () => {
        console.log("MongoDB disconnected");
    });
    mongoose_1.default.connection.on("error", (err) => {
        console.log("MongoDB connection error");
    });
    try {
        yield mongoose_1.default.connect(mongoUri);
    }
    catch (error) {
        console.log("Invalid URI for connecting to MongoDB");
    }
});
exports.connectionToDb = connectionToDb;
