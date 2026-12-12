// Configures the Express application

import express from "express";
import employeeRouter from "./routes/employee.routes.js";
import logger from "./middleware/logger.middleware.js";
import NotFound from "./middleware/notFound.middleware.js";
import errorHanlder from "./middleware/error.middleware.js";


// Creates an Express application instance.
const app = express();


// Built-in middleware to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({extended:true}));


// Custom application-level middleware
app.use(logger);


// Root endpoint
app.get("/", (req, res)=>{
    return res.status(200).json({
        success: true,
        message: "Employee Management Api is running"
    });
});


// Employee routes
app.use("/api/employess", employeeRouter)

// Health check route
app.get("/api/health", (req,res)=>{
    return res.status(200).json({
        success: true,
        status: "Heathy",
        message: "Server is working properly"
    })
});

// 404 middleware - after all routes
app.use(NotFound);

// Centralized error handler - last
app.use(errorHanlder);

export default app;