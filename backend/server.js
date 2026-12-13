// Starts and listens for HTTP requests

import connectDB from "./config/db.js";
import app from "./src/app.js";
import  dotenv  from "dotenv";

const PORT = 5000;
dotenv.config();


const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();