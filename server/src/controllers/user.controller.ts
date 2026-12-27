import type { Request, Response } from "express";
import { userService } from "../services/user.service.js";

export const userController = {
  async getMe(req: Request, res: Response) {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized.",
      });
    }

    const user = await userService.getProfile(Number(req.userId));

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json(user);
  },

  async getUserById(req: Request, res: Response) {
    const user = await userService.getProfile(Number(req.params.id));

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json(user);
  },

  async updateUser(req: Request, res: Response) {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized.",
      });
    }

    try {
      const user = await userService.updateProfile(req.userId, {
        username: req.body.username,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        avatar: req.body.avatar,
      });

      if (!user) {
        return res.status(404).json({
          message: "User not found.",
        });
      }

      return res.status(200).json(user);
    } catch (err) {
      if (
        err instanceof Error &&
        err.message === "Username is already taken."
      ) {
        return res.status(409).json({
          message: err.message,
        });
      }

      return res.status(500).json({
        message: "Internal server error.",
      });
    }
  },
};
