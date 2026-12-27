import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import AppError from "../utils/AppError.js";

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  let statusCode = 500;
  let message = "Something went wrong";
  let errors: { field?: string; message: string }[] = [];

  if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    errors = err.issues.map((i) => ({ field: i.path.slice(1).join("."), message: i.message }));
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err?.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON in request body";
  } else if (err?.code === "P2002") {
    statusCode = 409;
    message = "This record already exists";
  } else if (err?.code === "P2025") {
    statusCode = 404;
    message = "Record not found";
  } else if (err?.name === "PrismaClientValidationError" || err?.code === "P2003") {
    statusCode = 400;
    message = "Invalid request data";
  }

  if (statusCode === 500) console.error(err);
  if (errors.length === 0) errors = [{ message }];

  res.status(statusCode).json({ success: false, message, errors });
};

export default globalErrorHandler;