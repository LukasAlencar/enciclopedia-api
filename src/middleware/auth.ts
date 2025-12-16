import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../services/prisma";

export async function auth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  console.log("METHOD:", req.method);
  console.log("PATH:", req.path);
  console.log("Auth Header:", req.headers.authorization);
  if (req.method === "OPTIONS") {
    return next();
  }
  if (!authHeader)
    return res.status(401).json({ message: "Token não fornecido" });

  const [, token] = authHeader.split(" ");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: number };

    const user = await prisma.usuario.findUnique({
      where: { idUsuario: decoded.id }
    });

    if (!user) {
      return res.status(401).json({ message: "Usuário não existe mais" });
    }

    req.userAtivo = user.ativo == 1 ? 1 : 0;
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
}
