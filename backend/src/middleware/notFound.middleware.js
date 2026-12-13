import AppError from "../utils/AppError.js"

const NotFound = (req,res,next)=>{
    next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}

export default NotFound;