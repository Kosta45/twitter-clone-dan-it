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
@Entity("followings")
export class Follow {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.followings)
  follower!: Relation<User>;

  @ManyToOne(() => User, (user) => user.followers)
  following!: Relation<User>;
}
