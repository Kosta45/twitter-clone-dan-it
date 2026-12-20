import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { User } from "../entities/User.js";
import { Post } from "../entities/Post.js";
import { Like } from "../entities/Like.js";
import { Follow } from "../entities/Follow.js";

const requiredEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const AppDataSource = new DataSource({
  type: "postgres",
  url: requiredEnv("DATABASE_URL"),
  synchronize: false,
  logging: true,
  entities: [User, Post, Like, Follow],
  migrations: ["src/migrations/*.ts"],
  migrationsTableName: "migrations",
});

export default AppDataSource;
