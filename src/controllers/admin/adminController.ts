// src/controllers/admin/AdminController.ts
import { Request, Response } from "express";
import { prisma } from "../../services/prisma";
import { sendError } from "../../utils/apiError";

export class AdminController {
    /* ===================== DASHBOARD ===================== */

    static async estatisticas(req: Request, res: Response) {
        try {
            const [estatisticasRaw] = await prisma.$queryRaw<any[]>`
          SELECT * FROM vw_estatisticasgerais
        `;

            const rankingRaw = await prisma.$queryRaw<any[]>`
          CALL proc_rankingEditores()
        `;

            const estatisticas = {
                totalPessoas: Number(estatisticasRaw.totalPessoas),
                totalAutoridades: Number(estatisticasRaw.totalAutoridades),
                totalUsuarios: Number(estatisticasRaw.totalUsuarios),
                totalPostagens: Number(estatisticasRaw.totalPostagens),
                totalEdicoes: Number(estatisticasRaw.totalEdicoes),
            };

            const ranking = rankingRaw.map((r: any) => ({
                idUsuario: Number(r.f0),
                username: r.f1,
                totalEdicoes: Number(r.f2),
            }));

            return res.json({
                estatisticas,
                ranking,
            });
        } catch (error) {
            console.error("AdminEstatisticasController:", error);

            return sendError(res, {
                message: "Erro ao buscar estatísticas",
                code: "ADMIN_STATS_ERROR",
            });
        }
    }

    /* ===================== PESSOAS ===================== */

    // VIEW
    static async listarPessoas(req: Request, res: Response) {
        try {
            const pessoas = await prisma.$queryRaw`
        SELECT * FROM vw_pessoasresumo
      `;
            res.json(pessoas);
        } catch (error) {
            return sendError(res, {
                message: "Erro ao listar pessoas",
                code: "ADMIN_PESSOAS_LIST",
            });
        }
    }

    // PROCEDURE
    static async buscarPessoas(req: Request, res: Response) {
        try {
            const { termo } = req.query;

            const result = await prisma.$queryRaw<any[]>`
        CALL proc_buscaTextualPessoas(${termo})
      `;

            res.json(result[0]);
        } catch (error) {
            return sendError(res, {
                message: "Erro na busca de pessoas",
                code: "ADMIN_PESSOAS_SEARCH",
            });
        }
    }

    // PROCEDURE
    static async pessoaCompleta(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const result = await prisma.$queryRaw<any[]>`
        CALL proc_buscarPessoaCompleta(${Number(id)})
      `;

            res.json(result[0][0]);
        } catch (error) {
            return sendError(res, {
                message: "Erro ao buscar pessoa completa",
                code: "ADMIN_PESSOA_DETAIL",
            });
        }
    }

    /* ===================== POSTAGENS ===================== */

    // VIEW
    static async listarPostagens(req: Request, res: Response) {
        try {
            const posts = await prisma.$queryRaw`
        SELECT * FROM vw_postagensforumcompleto
      `;
            res.json(posts);
        } catch (error) {
            return sendError(res, {
                message: "Erro ao listar postagens",
                code: "ADMIN_POSTAGENS_LIST",
            });
        }
    }

    // PROCEDURE
    static async buscarPostagens(req: Request, res: Response) {
        try {
            const { pessoa, local, usuario } = req.query;

            const result = await prisma.$queryRaw<any[]>`
        CALL proc_buscarPostagens(
          ${pessoa ?? null},
          ${local ?? null},
          ${usuario ?? null}
        )
      `;

            res.json(result[0]);
        } catch (error) {
            return sendError(res, {
                message: "Erro ao buscar postagens",
                code: "ADMIN_POSTAGENS_SEARCH",
            });
        }
    }

    /* ===================== EDIÇÕES ===================== */

    // VIEW
    static async listarEdicoes(req: Request, res: Response) {
        try {
            const edicoes = await prisma.$queryRaw`
        SELECT * FROM vw_edicoesdetalhadas
      `;
            res.json(edicoes);
        } catch (error) {
            return sendError(res, {
                message: "Erro ao listar edições",
                code: "ADMIN_EDICOES_LIST",
            });
        }
    }

    // PROCEDURE
    static async registrarEdicao(req: Request, res: Response) {
        try {
            const { usuarioId, pessoaId, texto } = req.body;

            await prisma.$executeRaw`
        CALL proc_registrarEdicao(
          ${usuarioId},
          ${pessoaId},
          ${texto}
        )
      `;

            res.json({ success: true });
        } catch (error) {
            return sendError(res, {
                message: "Erro ao registrar edição",
                code: "ADMIN_EDICAO_CREATE",
            });
        }
    }
}
