import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const pessoaController = {
  async getAll(req: Request, res: Response) {
    const pessoas = await prisma.pessoa.findMany({ orderBy: { idPessoa: 'desc' } });
    res.json(pessoas);
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const pessoa = await prisma.pessoa.findUnique({
      where: { idPessoa: Number(id) },
      include: { usuarioCriador: true },
    });
    if (!pessoa) return res.status(404).json({ message: "Pessoa não encontrada" });
    res.json(pessoa);
  },

  async create(req: Request, res: Response) {
    try {

      const data = req.body;
      const imagem = req.file ? `/uploads/${req.file.filename}` : null;

      console.log("Criando pessoa com dados:", data, "e imagem:", imagem);
      const novaPessoa = await prisma.pessoa.create({
        data: {
          ...data,
          imagem: imagem || null,
          idUsuarioCriador: req.userId!,
          ativo: 1,
          idAutoridade: data.idAutoridade ? Number(data.idAutoridade) : null,
        }
      });
      res.status(201).json(novaPessoa);
    } catch (error) {
      console.log("Erro ao criar pessoa:", error);
      res.status(400).json({ message: "Erro ao criar pessoa", error });
    }
  },

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const imagem = req.file ? `/uploads/${req.file.filename}` : null;

    console.log("Editando pessoa com dados:", data, "e imagem:", req.file);

    const pessoa = await prisma.pessoa.update({
      where: { idPessoa: Number(id) },
      data: {
        ...data, idUsuarioEditor: req.userId!, imagem: imagem || null,
        idAutoridade: data.idAutoridade ? Number(data.idAutoridade) : null,
      },
    });
    res.json(pessoa);
  },

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await prisma.pessoa.delete({ where: { idPessoa: Number(id) } });
    res.status(204).send();
  },
};
