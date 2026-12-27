import { userRepository } from "../repositories/user.repository.js";

export const userService = {
  async getProfile(id: number) {
    const user = await userRepository.findById(id);

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };
  },

  async updateProfile(
    id: number,
    data: {
      username?: string;
      firstName?: string;
      lastName?: string;
      avatar?: string;
    },
  ) {
    if (data.username) {
      const existingUser = await userRepository.findByUsername(data.username);

      if (existingUser && existingUser.id !== id) {
        throw new Error("Username is already taken.");
      }
    }

    const user = await userRepository.update(id, data);

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };
  },
};
