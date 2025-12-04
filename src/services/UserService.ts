import {
  IUserRepository,
  UserRepository,
} from "../repositories/UserRepository";
import { User } from "../entities/User";

export class UserService {
  private userRepo: IUserRepository;

  constructor(userRepo?: IUserRepository) {
    this.userRepo = userRepo || new UserRepository();
  }

  getUser = async (id: string): Promise<User> => {
    const user = await this.userRepo.findById(id);
    if (!user) throw new Error("User not found");
    return user;
  };

  createUser = async (payload: Partial<User>): Promise<User> => {
    const existing = await this.userRepo.findByEmail(payload.email as string);
    if (existing) throw new Error("Email already in use");
    return this.userRepo.create(payload);
  };

  listUsers = async (
    limit: number = 20,
    offset: number = 0
  ): Promise<User[]> => {
    return this.userRepo.list(limit, offset);
  };

  getUserByEmail = async (email: string): Promise<User> => {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new Error("User not found");
    return user;
  };
}
