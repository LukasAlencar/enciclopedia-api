import { Router } from "express";
import { perfilController } from "../controllers/perfilController";
import { auth } from "../middleware/auth";
import { upload } from "../config/multer";

const router = Router();

/**
 * Perfil do usuário logado
 */
router.get("/me", auth, perfilController.getMe);

/**
 * Criar perfil do fórum
 */
router.post(
  "/",
  auth,
  upload.single("imagemPerfil"),
  perfilController.create
);

/**
 * Atualizar perfil do fórum
 */
router.put(
  "/me",
  auth,
  upload.single("imagemPerfil"),
  perfilController.update
);

export default router;
