import type { Request, Response } from "express";
import { postService } from "../services/post.service.js";

export const postController = {
  async getAll(req: Request, res: Response) {
    try {
      const posts = await postService.getAll();
      return res.status(200).json(posts);
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "Invalid post ID",
        });
      }

      const post = await postService.getById(id);

      if (!post) {
        return res.status(404).json({
          message: "Post not found",
        });
      }

      return res.status(200).json(post);
    } catch (err) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const { title, text, imageUrl } = req.body;

      if (typeof title !== "string" || typeof text !== "string") {
        return res.status(400).json({
          message: "Title and text are required",
        });
      }

      if (req.userId === undefined) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      const post = await postService.create(
        { title, text, imageUrl },
        req.userId,
      );

      return res.status(201).json(post);
    } catch (err) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "Invalid post ID",
        });
      }

      if (req.userId === undefined) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      const { title, text, imageUrl } = req.body ?? {};

      if (
        (title !== undefined && typeof title !== "string") ||
        (text !== undefined && typeof text !== "string") ||
        (imageUrl !== undefined &&
          imageUrl !== null &&
          typeof imageUrl !== "string") ||
        (title === undefined && text === undefined && imageUrl === undefined)
      ) {
        return res.status(400).json({
          message: "Invalid update data",
        });
      }

      const result = await postService.update(
        id,
        {
          title,
          text,
          imageUrl,
        },
        req.userId,
      );

      return res.status(200).json(result);
    } catch (err) {
      if (err instanceof Error) {
        if (err.message === "Post not found.") {
          return res.status(404).json({
            message: err.message,
          });
        }

        if (err.message === "You are not the author") {
          return res.status(403).json({
            message: err.message,
          });
        }
      }

      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "Invalid post ID",
        });
      }

      if (req.userId === undefined) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      await postService.delete(id, req.userId);

      return res.status(200).json({
        message: "Post deleted successfully",
      });
    } catch (err) {
      if (err instanceof Error) {
        if (err.message === "Post not found.") {
          return res.status(404).json({
            message: err.message,
          });
        }

        if (err.message === "You are not the author") {
          return res.status(403).json({
            message: err.message,
          });
        }
      }

      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },
};
