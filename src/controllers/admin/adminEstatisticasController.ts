import { Request, Response } from "express";
import { prisma } from "../../services/prisma";
import { sendError } from "../../utils/apiError";

export class AdminEstatisticasController {
  static async gerais(req: Request, res: Response) {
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
      
      console.log(ranking)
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
}
