const errorHanlder = (err, req,res,next)=>{
    
    if(res.headersSent){
        return next(err);
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: statusCode == 500 ? "Internal server error" : err.message
    });

}

export default errorHanlder;