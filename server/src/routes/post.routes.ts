import { Router } from "express";
import { postController } from "../controllers/post.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const postRouter = Router();

postRouter.get("/", postController.getAll);
postRouter.get("/:id", postController.getById);
postRouter.post("/", authMiddleware, postController.create);
postRouter.patch("/:id", authMiddleware, postController.update);
postRouter.delete("/:id", authMiddleware, postController.delete);

export default postRouter;
