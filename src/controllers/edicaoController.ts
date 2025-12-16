import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const edicaoController = {
  async getAll(req: Request, res: Response) {
    const edicoes = await prisma.edicao.findMany({
      include: { usuarioEditor: true, pessoaEditada: true },
    });
    res.json(edicoes);
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const edicao = await prisma.edicao.findUnique({
      where: { idEdicao: Number(id) },
      include: { usuarioEditor: true, pessoaEditada: true },
    });
    if (!edicao) return res.status(404).json({ message: "Edição não encontrada" });
    res.json(edicao);
  },

  async create(req: Request, res: Response) {
    const data = req.body;
    const novaEdicao = await prisma.edicao.create({ data });
    res.status(201).json(novaEdicao);
  },

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const edicao = await prisma.edicao.update({
      where: { idEdicao: Number(id) },
      data,
    });
    res.json(edicao);
  },

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await prisma.edicao.delete({ where: { idEdicao: Number(id) } });
    res.status(204).send();
  },
};
