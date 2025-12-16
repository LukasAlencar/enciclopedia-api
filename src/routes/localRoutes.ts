import { Router } from "express";
import { localController } from "../controllers/localController";
import { auth } from "../middleware/auth";

const router = Router();

router.get("/", auth, localController.getAll);
router.post("/", auth, localController.create);
router.get("/:id", auth, localController.getById);
router.put("/:id", auth, localController.update);

export default router;
