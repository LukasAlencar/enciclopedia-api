

import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const postController = {

  async respond(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { post } = req.body;
      const usuarioAutor = req.userId;
  
      if (!post) {
        return res.status(400).json({
          message: "Texto da resposta é obrigatório",
        });
      }
  
      const respostaCriada = await prisma.postagemforum.create({
        data: {
          post,
          usuarioAutor,
          parentId: Number(id),
        },
      });
  
      const respostaCompleta = await prisma.postagemforum.findUnique({
        where: { idPost: respostaCriada.idPost },
        include: {
          usuario: {
            select: {
              idUsuario: true,
              username: true,
              perfis: {
                select: {
                  apelidoPublico: true,
                  imagemPerfil: true,
                  nivelPerfil: true,
                  bio: true,
                  medalha1: true,
                  legendaMedalha1: true,
                },
              },
            },
          },
        },
      });
  
      return res.status(201).json(respostaCompleta);
    } catch (err: any) {
      console.error("postsController.respond:", err);
  
      return res.status(400).json({
        message:
          err?.cause?.message ||
          "Erro ao responder postagem",
      });
    }
  },
  async getFeed(req: Request, res: Response) {
    try {
      const feed = await prisma.postagemforum.findMany({
        where: {
          parentId: null, // só posts principais
        },
        orderBy: {
          dataPost: "desc",
        },
        include: {
          usuario: {
            select: {
              username: true,
              perfis: {
                select: {
                  apelidoPublico: true,
                  imagemPerfil: true,
                  nivelPerfil: true,
                },
              },
            },
          },
          autoridade: true,

          respostas: {
            orderBy: { dataPost: "asc" },
            include: {
              usuario: {
                select: {
                  username: true,
                  perfis: {
                    select: {
                      apelidoPublico: true,
                      imagemPerfil: true,
                      nivelPerfil: true,
                    },
                  },
                },
              },
            },
          },
        },
      });


      res.json(feed);

    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao buscar feed" });
    }
  },
  async create(req: Request, res: Response) {
    try {
      const {
        assuntoPessoa,
        assuntoLocal,
        assunto,
        post,
      } = req.body;

      const imagem = req.file ? `/uploads/${req.file.filename}` : null;

      const usuarioAutor = req.userId;

      if (!post) {
        return res.status(400).json({ error: "O campo 'post' é obrigatório." });
      }

      const novaPostagem = await prisma.postagemforum.create({
        data: {
          usuarioAutor,
          assuntoPessoa: assuntoPessoa ? Number(assuntoPessoa) : null,
          assuntoLocal: assuntoLocal ? Number(assuntoLocal) : null,
          assunto: assunto || null,
          post,
          imagem: imagem || null,
          ativo: 1, // ativo = 1 (padrão)
        },
      });
      console.log(novaPostagem);
      return res.status(201).json(novaPostagem);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar postagem." });
    }
  },
};
