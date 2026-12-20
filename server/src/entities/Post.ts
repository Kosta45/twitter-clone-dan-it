import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  type Relation,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from "typeorm";

import { User } from "./User.js";
import { Like } from "./Like.js";

@Entity("posts")
export class Post {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "title", type: "varchar", length: 50 })
  title!: string;

  @Column({ type: "varchar", length: 280 })
  text!: string;

  @Column({ type: "varchar", nullable: true })
  imageUrl!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.posts, { nullable: false })
  user!: Relation<User>;

  @OneToMany(() => Like, (like) => like.post)
  likes!: Relation<Like[]>;
}
