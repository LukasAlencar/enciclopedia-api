import { Router } from "express";
import { AutoridadeController } from "../controllers/autoridadeController";
import { auth } from "../middleware/auth";

const router = Router();

router.get("/", auth, AutoridadeController.getAutoridades);
router.get("/:id", auth, AutoridadeController.getById);
router.post("/", auth, AutoridadeController.create);
router.put("/:id", auth, AutoridadeController.update);


export default router;
