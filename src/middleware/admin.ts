import { Request, Response, NextFunction } from "express";

export function admin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const userId = req.userId;

  if (userId !== 1) {
    return res.status(403).json({
      error: "Acesso restrito a administradores",
    });
  }

  return next();
}
