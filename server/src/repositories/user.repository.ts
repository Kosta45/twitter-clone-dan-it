import AppDataSource from "../config/data-source.js";
import { User } from "../entities/User.js";

const repository = AppDataSource.getRepository(User);

export const userRepository = {
  async findById(id: number) {
    return repository.findOneBy({ id });
  },

  async findByUsername(username: string) {
    return repository.findOneBy({ username });
  },

  async update(id: number, data: Partial<User>) {
    await repository.update(id, data);
    return repository.findOneBy({ id });
  },
};
