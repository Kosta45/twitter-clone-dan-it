import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  type Relation,
} from "typeorm";
import { Post } from "./Post.js";
import { Like } from "./Like.js";
import { Follow } from "./Follow.js";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 50, unique: true })
  username!: string;

  @Column({ type: "varchar", length: 255 })
  passwordHash!: string;

  @Column({ type: "varchar", length: 100, nullable: true })
  firstName!: string | null;

  @Column({ type: "varchar", length: 100, nullable: true })
  lastName!: string | null;

  @Column({ type: "varchar", nullable: true })
  avatar!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Post, (post) => post.user)
  posts!: Relation<Post[]>;

  @OneToMany(() => Like, (like) => like.user)
  likes!: Relation<Like[]>;

  @OneToMany(() => Follow, (follow) => follow.follower)
  followings!: Relation<Follow[]>;

  @OneToMany(() => Follow, (follow) => follow.following)
  followers!: Relation<Follow[]>;
}
