import { Router } from "express";
import AuthController from "./auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = Router();

// Registration
authRouter.post("/register", AuthController.register);

// Login
authRouter.post("/login", AuthController.login);

//test
authRouter.get("/test", authMiddleware, (req, res) => {
  res.json({ message: "Auth routes are working!" });
});

export default authRouter;
