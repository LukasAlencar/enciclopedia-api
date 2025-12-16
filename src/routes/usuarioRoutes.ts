import { Router } from "express";
import { usuarioController } from "../controllers/usuarioController";
import { auth } from "../middleware/auth";
import { admin } from "../middleware/admin";

const router = Router();

router.get("/", auth, admin, usuarioController.getAll);
router.get("/:id", usuarioController.getById);
router.post("/", usuarioController.create);
router.put("/:id", auth, usuarioController.update);
router.delete("/:id", auth, usuarioController.delete);

export default router;
