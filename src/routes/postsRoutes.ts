import { Router } from "express";
import { postController } from "../controllers/postsController";
import { auth } from "../middleware/auth";
import { upload } from "../config/multer";

const router = Router();

router.get("/feed", postController.getFeed);
router.post("/", auth, upload.single("imagem"), postController.create);
router.post("/:id/responder", auth, postController.respond);



export default router;
