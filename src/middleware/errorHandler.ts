import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  error: AppError | ZodError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = "Erro interno do servidor";
  let details: any = undefined;

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    statusCode = 400;
    message = "Dados de entrada inválidos";
    details = error.issues.map((err) => ({
      field: err.path.join("."),
      message: err.message,
    }));
  }
  // Handle custom application errors
  else if (error.statusCode) {
    statusCode = error.statusCode;
    message = error.message;
  }
  // Handle Prisma errors
  else if (error.name === "PrismaClientKnownRequestError") {
    statusCode = 400;
    message = "Erro na operação do banco de dados";
  }
  // Handle other known errors
  else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Dados de entrada inválidos";
  }

  // Log error in development
  if (process.env.NODE_ENV === "development") {
    console.error("Error:", {
      message: error.message,
      stack: error.stack,
      statusCode,
      url: req.url,
      method: req.method,
    });
  }

  res.status(statusCode).json({
    error: {
      message,
      statusCode,
      ...(details && { details }),
      ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
    },
  });
};
