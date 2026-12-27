import type { Request, Response, NextFunction } from "express";

const errorHandler = (err : any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    if (err.name === "ValidationError") {
        const errorss = Object.values(err.errors).map((el: any) => {
            return {
                path: el.path,
                message: el.message
            }
        })
        statusCode = 400;
        message = errorss;
    }

    if(err.code === 11000){
       const field = Object.keys(err.keyValue)[0];
       statusCode = 400;
       message = `${field} already exists`;
    }

    if(process.env.NODE_ENV === 'development'){
        res.status(statusCode).json({
            success: false,
            name: err.name,
            error: message || "Internal Server Error",
            stack: err.stack
        })
    }else{
        res.status(statusCode).json({
            success: false,
            error: message || "Internal Server Error"
        })
    }
}
export default errorHandler;
