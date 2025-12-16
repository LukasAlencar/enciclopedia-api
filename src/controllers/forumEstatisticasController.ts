// src/controllers/forumEstatisticasController.ts
import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const ForumEstatisticasController = {
  async get(req: Request, res: Response) {
    try {
      // total de tópicos (posts raiz)
      const totalTopicos = await prisma.postagemforum.count({
        where: { parentId: null, ativo: 1 },
      });

      // total de respostas (posts que são reply)
      const totalRespostas = await prisma.postagemforum.count({
        where: { parentId: {not: null}},
      });

      // total de usuários
      const totalUsuarios = await prisma.usuario.count();

      // total de perfis de fórum
      const totalPerfisForum = await prisma.perfilforum.count({
        where: { ativo: 1 },
      });

      // pessoa histórica mais discutida (entre tópicos raiz)
      const pessoaMaisDiscutida = await prisma.postagemforum.groupBy({
        by: ["assuntoPessoa"],
        where: {
          parentId: null,
          ativo: 1,
          assuntoPessoa: { not: null },
        },
        _count: {
          assuntoPessoa: true,
        },
        orderBy: {
          _count: {
            assuntoPessoa: "desc",
          },
        },
        take: 1,
      });
      

      let pessoaMaisDiscutidaInfo: {
        idAutoridade: number | null;
        nome: string | null;
        totalTopicos: number;
      } | null = null;
      
      if (
        pessoaMaisDiscutida.length > 0 &&
        pessoaMaisDiscutida[0].assuntoPessoa !== null
      ) {
        const idAutoridade = pessoaMaisDiscutida[0].assuntoPessoa as number;
      
        const autoridade = await prisma.autoridade.findUnique({
          where: { id_autoridade: idAutoridade },
          select: { id_autoridade: true, nome: true, nomeCompleto: true },
        });
      
        pessoaMaisDiscutidaInfo = {
          idAutoridade,
          nome: autoridade?.nomeCompleto || autoridade?.nome || null,
          totalTopicos: pessoaMaisDiscutida[0]._count.assuntoPessoa,
        };
      }
      

      return res.json({
        totalTopicos,
        totalRespostas,
        totalUsuarios,
        totalPerfisForum,
        pessoaMaisDiscutida: pessoaMaisDiscutidaInfo,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao carregar estatísticas do fórum." });
    }
  },
};
