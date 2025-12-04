import { NextFunction, Request, Response } from "express";
import { UserService } from "../services/UserService";
import jwt from "jsonwebtoken";
import { User } from "../entities/User";

export class AuthMiddleware {
  private userService: UserService;

  constructor(userService?: UserService) {
    this.userService = userService || new UserService();
  }

  authenticate = async (
    req: Request & { user?: User },
    res: Response,
    next: NextFunction
  ) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
      const user = await this.userService.getUser(decoded.userId);
      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
}
