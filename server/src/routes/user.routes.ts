import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get("/me", authMiddleware, userController.getMe);
userRouter.get("/:id", userController.getUserById);
userRouter.patch("/me", authMiddleware, userController.updateUser);

export default userRouter;
