// Configures the Express application

import express from "express";
import employeeRouter from "./routes/employee.routes.js";
import logger from "./middleware/logger.middleware.js";
import NotFound from "./middleware/notFound.middleware.js";
import errorHanlder from "./middleware/error.middleware.js";
import cors from "cors"
import helmet from "helmet" 
import rateLimiter from "./middleware/rateLimiter.middleware.js";
import departmentRoutes from "./routes/department.routes.js";


// Creates an Express application instance.
const app = express();
app.use(helmet())

// mongodb+srv://ar7541147_db_user:GFkLxS8YGZFgEam2@cluster0.7nu1cal.mongodb.net/
app.use(rateLimiter)
// Built-in middleware to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin: "http://localhost:4200"
}));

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
app.use("/api/departments", departmentRoutes);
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