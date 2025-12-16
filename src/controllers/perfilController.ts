import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const perfilController = {

  /**
   * GET /perfil-forum/me
   */
  async getMe(req: Request, res: Response) {
    try {
      const usuarioId = req.userId;

      const perfil = await prisma.perfilforum.findFirst({
        where: {
          usuarioId,
          ativo: 1,
        },
        include: {
          usuario: {
            select: {
              idUsuario: true,
              username: true,
              email: true,
              dataCadastro: true,
            },
          },
        },
      });

      if (!perfil) {
        return res.status(404).json({ error: "Perfil não encontrado" });
      }

      return res.json(perfil);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao buscar perfil" });
    }
  },

  /**
   * POST /perfil-forum
   * Cria perfil (somente se não existir)
   */
  async create(req: Request, res: Response) {
    try {
      const usuarioId = req.userId;

      const perfilExistente = await prisma.perfilforum.findFirst({
        where: { usuarioId },
      });

      if (perfilExistente) {
        return res
          .status(400)
          .json({ error: "Usuário já possui perfil" });
      }

      const {
        apelidoPublico,
        bio,
        assuntoInteresse1,
        assuntoInteresse2,
        assuntoInteresse3,
        assuntoInteresse4,
      } = req.body;

      const imagemPerfil = req.file
        ? `/uploads/${req.file.filename}`
        : null;

      const perfil = await prisma.perfilforum.create({
        data: {
          usuarioId,
          apelidoPublico,
          bio,
          imagemPerfil,
          nivelPerfil: 1,
          numeroEdicoes: 0,
          pessoasCriadas: 0,
          ativo: 1,
          assuntoInteresse1,
          assuntoInteresse2,
          assuntoInteresse3,
          assuntoInteresse4,
        },
      });

      return res.status(201).json(perfil);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao criar perfil" });
    }
  },

  /**
   * PUT /perfil-forum/me
   * Atualiza perfil existente
   */
  async update(req: Request, res: Response) {
    try {
      const usuarioId = req.userId;

      const perfilExistente = await prisma.perfilforum.findFirst({
        where: { usuarioId },
      });

      if (!perfilExistente) {
        return res
          .status(404)
          .json({ error: "Perfil não encontrado" });
      }

      const {
        apelidoPublico,
        bio,
        assuntoInteresse1,
        assuntoInteresse2,
        assuntoInteresse3,
        assuntoInteresse4,
      } = req.body;

      const imagemPerfil = req.file
        ? `/uploads/${req.file.filename}`
        : perfilExistente.imagemPerfil;

      const perfilAtualizado = await prisma.perfilforum.update({
        where: { idPerfil: perfilExistente.idPerfil },
        data: {
          apelidoPublico,
          bio,
          imagemPerfil,
          assuntoInteresse1,
          assuntoInteresse2,
          assuntoInteresse3,
          assuntoInteresse4,
        },
      });

      return res.json(perfilAtualizado);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao atualizar perfil" });
    }
  },
};
