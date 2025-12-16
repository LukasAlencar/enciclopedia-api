import { Router } from "express";
import { AdminController } from "../controllers/admin/adminController";
import { auth } from "../middleware/auth";
import { admin } from "../middleware/admin";
import { AdminUserController } from "../controllers/admin/adminUserController";

const router = Router();

// ================= DASHBOARD =================
router.get("/estatisticas", auth, admin, AdminController.estatisticas);

// ================= PESSOAS =================
router.get("/pessoas", auth, admin, AdminController.listarPessoas);
router.get("/pessoas/busca", auth, admin, AdminController.buscarPessoas);
router.get("/pessoas/:id", auth, admin, AdminController.pessoaCompleta);

// ================= POSTAGENS =================
router.get("/postagens", auth, admin, AdminController.listarPostagens);
router.get("/postagens/busca", auth, admin, AdminController.buscarPostagens);

// ================= EDIÇÕES =================
router.get("/edicoes", auth, admin, AdminController.listarEdicoes);
router.post("/edicoes", auth, admin, AdminController.registrarEdicao);

router.patch(
  "/usuarios/:id/inativar",
  auth,
  admin,
  AdminUserController.inativar
);

export default router;
