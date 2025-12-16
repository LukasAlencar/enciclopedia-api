import { Request, Response } from "express";
import { prisma } from "../../services/prisma";
import { sendError } from "../../utils/apiError";

export class AdminUserController {
  static async inativar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      console.log("Inativar usuário ID:", id, "Status:", status);

      // impede inativar o admin principal (id 1)
      if (Number(id) === 1) {
        return sendError(res, {
          message: "Não é permitido inativar o administrador principal.",
          code: "ADMIN_PROTECTED_USER",
          status: 403,
        });
      }

      await prisma.usuario.update({
        where: { idUsuario: Number(id) },
        data: { ativo: Number(status)},
      });

      return res.json({
        message: "Usuário inativado com sucesso",
      });
    } catch (error) {
      console.error("AdminUserController.inativar:", error);

      return sendError(res, {
        message: "Erro ao inativar usuário",
        code: "ADMIN_INATIVAR_USER_ERROR",
      });
    }
  }
}
