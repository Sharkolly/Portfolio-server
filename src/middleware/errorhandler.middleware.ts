import type { Request, Response, NextFunction } from "express";
import logger from "../logger";

const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.info("🔥Error:", error?.message);

  if (!res.headersSent) {
    const statusCode = (error as any)?.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      message: error?.message || "Internal Server Error",
    });
  }
};

export default errorHandler;
