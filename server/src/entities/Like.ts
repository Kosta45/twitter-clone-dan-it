import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Unique,
  type Relation,
  CreateDateColumn,
} from "typeorm";
import { Post } from "./Post.js";
import { User } from "./User.js";

@Unique(["user", "post"])
@Entity("likes")
export class Like {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.likes)
  user!: Relation<User>;

  @ManyToOne(() => Post, (post) => post.likes)
  post!: Relation<Post>;
}
