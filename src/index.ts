import { configDotenv } from "dotenv";
import app from "./app";
import * as http from "node:http";
import {connectionToDb} from "./dbConnection";


async function startServer(): Promise<void> {
    configDotenv({ path: ".env" });

    const PORT = Number(process.env.PORT) || 4000;
    const HOST = process.env.HOST || "localhost";
    const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost";

    await connectionToDb(MONGO_URI);

    const server = http.createServer(app);

    server.listen(PORT, HOST, async () => {
        console.log(`Server started on port ${PORT}`);
    })

}

startServer().catch((err) => {
    console.error("Critical error during server start:", err);
    process.exit(1);
});