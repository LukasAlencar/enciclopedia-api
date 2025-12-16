import { Router } from "express";
import { pessoaController } from "../controllers/pessoaController";
import { auth } from "../middleware/auth";
import { upload } from "../config/multer";

const router = Router();

router.get("/", pessoaController.getAll);
router.get("/:id", pessoaController.getById);
router.post("/", auth, upload.single("imagem"), pessoaController.create);
router.put("/:id", auth, upload.single("imagem"), pessoaController.update);
router.delete("/:id", auth, pessoaController.delete);

export default router;
