import { postRepository } from "../repositories/post.repository.js";
import { userRepository } from "../repositories/user.repository.js";
import type {
  CreatePostData,
  UpdatePostData,
} from "../repositories/post.repository.js";

export const postService = {
  async getAll() {
    return postRepository.findAll();
  },

  async getById(id: number) {
    const post = await postRepository.findById(id);

    if (!post) {
      throw new Error("Post not found.");
    }

    return {
      id: post.id,
      title: post.title,
      text: post.text,
      imageUrl: post.imageUrl,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      user: {
        id: post.user.id,
        email: post.user.email,
      },
    };
  },

  async create(data: Omit<CreatePostData, "user">, userId: number) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const newPost = await postRepository.create({
      ...data,
      user,
    });

    const createdPost = await postRepository.findById(newPost.id);

    if (!createdPost) {
      throw new Error("Post not found.");
    }
    return {
      id: createdPost.id,
      title: createdPost.title,
      text: createdPost.text,
      imageUrl: createdPost.imageUrl,
      createdAt: createdPost.createdAt,
      updatedAt: createdPost.updatedAt,
      user: {
        id: createdPost.user.id,
        email: createdPost.user.email,
      },
    };
  },

  async update(id: number, data: UpdatePostData, userId: number) {
    const post = await postRepository.findById(id);

    if (!post) {
      throw new Error("Post not found.");
    }

    if (post.user.id !== userId) {
      throw new Error("You are not the author");
    }

    await postRepository.update(id, data);

    const updatedPost = await postRepository.findById(id);
    if (!updatedPost) {
      throw new Error("Post not found.");
    }

    return {
      id: updatedPost.id,
      title: updatedPost.title,
      text: updatedPost.text,
      imageUrl: updatedPost.imageUrl,
      createdAt: updatedPost.createdAt,
      updatedAt: updatedPost.updatedAt,
      user: {
        id: updatedPost.user.id,
        email: updatedPost.user.email,
      },
    };
  },

  async delete(id: number, userId: number) {
    const post = await postRepository.findById(id);

    if (!post) {
      throw new Error("Post not found.");
    }

    if (post.user.id !== userId) {
      throw new Error("You are not the author");
    }

    return postRepository.delete(id);
  },
};
