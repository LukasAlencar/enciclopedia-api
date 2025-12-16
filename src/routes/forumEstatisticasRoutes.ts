// src/routes/forumEstatisticasRoutes.ts
import { Router } from "express";
import { ForumEstatisticasController } from "../controllers/forumEstatisticasController";
import { auth } from "../middleware/auth";

const router = Router();

router.get("/estatisticas", auth, ForumEstatisticasController.get);

export default router;
