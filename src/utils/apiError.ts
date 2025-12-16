import { Response } from "express";

interface ApiErrorOptions {
  status?: number;
  message: string;
  code?: string;
  details?: any;
}

export function sendError(res: Response, options: ApiErrorOptions) {
  const {
    status = 500,
    message,
    code = "INTERNAL_ERROR",
    details = null,
  } = options;

  return res.status(status).json({
    success: false,
    message,
    code,
    details,
  });
}
