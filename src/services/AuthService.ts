import { User } from "../entities/User";
import { UserService } from "./UserService";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export class AuthService {
  private userService: UserService;

  constructor(userService?: UserService) {
    this.userService = userService || new UserService();
  }

  login = async (
    email: string,
    password: string
  ): Promise<Partial<User> & { token: string }> => {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      (user as any).passwordHash
    );
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );
    return {
      ...user,
      token,
    };
  };
}
