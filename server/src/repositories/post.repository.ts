import AppDataSource from "../config/data-source.js";
import { Post } from "../entities/Post.js";
import type { User } from "../entities/User.js";

const repository = AppDataSource.getRepository(Post);

export type CreatePostData = {
  title: string;
  text: string;
  imageUrl?: string | null;
  user: User;
};

export type UpdatePostData = {
  title?: string;
  text?: string;
  imageUrl?: string | null;
};

export const postRepository = {
  async create(data: CreatePostData) {
    const post = repository.create(data);
    return repository.save(post);
  },

  async findAll() {
    return repository.find();
  },

  async findById(id: number) {
    return repository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });
  },

  async update(id: number, data: UpdatePostData) {
    return repository.update(id, data);
  },

  async delete(id: number) {
    return repository.delete(id);
  },
};
