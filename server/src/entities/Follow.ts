import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  Unique,
  type Relation,
} from "typeorm";

import { User } from "./User.js";

@Unique(["follower", "following"])
@Entity("follows")
export class Follow {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.followings, { nullable: false })
  follower!: Relation<User>;

  @ManyToOne(() => User, (user) => user.followers, { nullable: false })
  following!: Relation<User>;
}
