import { Router } from "express";
import { edicaoController } from "../controllers/edicaoController";

const router = Router();

router.get("/", edicaoController.getAll);
router.get("/:id", edicaoController.getById);
router.post("/", edicaoController.create);
router.put("/:id", edicaoController.update);
router.delete("/:id", edicaoController.delete);

export default router;
