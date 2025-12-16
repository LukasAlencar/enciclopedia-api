import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const usuarioController = {
  async getAll(req: Request, res: Response) {
    const usuarios = await prisma.usuario.findMany({select: {idUsuario: true, username: true, email: true, ativo: true, dataCadastro: true}});
    console.log(usuarios);
    res.json(usuarios);
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const usuario = await prisma.usuario.findUnique({ where: { idUsuario: Number(id) } });
    if (!usuario) return res.status(404).json({ message: "Usuário não encontrado" });
    res.json(usuario);
  },

  async create(req: Request, res: Response) {
    const { username, email, senha, ativo } = req.body;
    const usuario = await prisma.usuario.create({
      data: { username, email, senha, ativo },
    });
    res.status(201).json(usuario);
  },

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const { username, email, senha, ativo } = req.body;
    const usuario = await prisma.usuario.update({
      where: { idUsuario: Number(id) },
      data: { username, email, senha, ativo },
    });
    res.json(usuario);
  },

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await prisma.usuario.delete({ where: { idUsuario: Number(id) } });
    res.status(204).send();
  },
};
