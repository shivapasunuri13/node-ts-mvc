import { Repository } from "typeorm";
import { User } from "../entities/User";
import { AppDataSource } from "../database/datasource";

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: Partial<User>): Promise<User>;
  update(id: string, data: Partial<User>): Promise<User | null>;
  delete(id: string): Promise<boolean>;
  list(limit: number, offset: number): Promise<User[]>;
}

export class UserRepository implements IUserRepository {
  private repo: Repository<User>;

  constructor() {
    this.repo = AppDataSource.getRepository(User);
  }

  findById = async (id: string): Promise<User | null> => {
    return await this.repo.findOneBy({ id });
  };

  findByEmail = async (email: string): Promise<User | null> => {
    return await this.repo.findOneBy({ email });
  };

  create = async (data: Partial<User>): Promise<User> => {
    const u = this.repo.create(data);
    return await this.repo.save(u);
  };

  update = async (id: string, data: Partial<User>): Promise<User | null> => {
    await this.repo.update(id, data);
    return await this.findById(id);
  };

  delete = async (id: string): Promise<boolean> => {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  };

  list = async (limit: number = 20, offset: number = 0): Promise<User[]> => {
    return await this.repo.find({ take: limit, skip: offset });
  };
}
