import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AppDataSource from "../config/data-source.js";
import { User } from "../entities/User.js";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

export class AuthService {
  private userRepository = AppDataSource.getRepository(User);

  private generateToken(userId: number, email: string): string {
    return jwt.sign({ userId, email }, JWT_SECRET!, {
      expiresIn: "1h",
    });
  }

  async register(
    email: string,
    username: string,
    password: string,
    confirmPassword: string,
    firstName?: string,
    lastName?: string,
  ) {
    if (password !== confirmPassword) {
      throw new Error("Passwords do not match.");
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    const existingUser = await this.userRepository.findOneBy([
      { email: normalizedEmail },
      { username: normalizedUsername },
    ]);

    if (existingUser) {
      throw new Error("User already exists!");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      email: normalizedEmail,
      passwordHash: hashedPassword,
      username: normalizedUsername,
      firstName: firstName?.trim() || null,
      lastName: lastName?.trim() || null,
    });

    await this.userRepository.save(user);

    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      token: `Bearer ${token}`,
    };
  }

  async login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await this.userRepository.findOneBy({
      email: normalizedEmail,
    });

    if (!existingUser) {
      throw new Error("Invalid email or password.");
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.passwordHash,
    );

    if (!isPasswordValid) {
      throw new Error("Invalid email or password.");
    }
    const token = this.generateToken(existingUser.id, existingUser.email);

    return {
      user: {
        id: existingUser.id,
        email: existingUser.email,
        username: existingUser.username,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
      },
      token: `Bearer ${token}`,
    };
  }
}
