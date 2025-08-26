import { NextFunction, Request, Response } from "express";
import { appError } from "./appError";
import { devMode } from "../config/server.config";
export function globalHandler(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: any,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  if (devMode) console.log(error);
  if (error.name === "PrismaClientValidationError") {
    error = new appError(
      "Invalid Input , please check your query",
      400,
      "DB_VALIDATION_ERROR"
    );
  }
  if (error.code === "P2002") {
    error = new appError(
      "Record already exist in database ",
      409,
      "DUPLICATE_ERROR"
    );
  }
  if (error.code === "P2025") {
    error = new appError("Record not found ", 404, "NOT_FOUND");
  }
  if (error.code === "P2003") {
    error = new appError(
      "Record with given id  do not exist ",
      404,
      "NOT_FOUND"
    );
  }
  // * mongo db error handlers
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    error = new appError(
      `Duplicate value for field '${field}': ${error.keyValue[field]}`,
      409,
      "DUPLICATE_ERROR"
    );
  }
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(
      (err) => (err as { message: string }).message
    );
    error = new appError(messages.join(", "), 400, "VALIDATION_ERROR");
  }
  if (error.name === "CastError") {
    error = new appError(
      `Invalid ${error.path}: ${error.value}`,
      400,
      "CAST_ERROR"
    );
  }
  if (
    error.name === "MongoNetworkError" ||
    error.name === "MongooseServerSelectionError"
  ) {
    error = new appError(
      "Database connection failed",
      503,
      "DB_CONNECTION_ERROR"
    );
  }

  res.status(error.statusCode || 500).json({
    status: error.status || "error",
    message: error.message,
    code: error.code,
    ...(error.data && { error: error.data }),
  });
}
