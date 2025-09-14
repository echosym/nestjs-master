import { User } from '../entities/user.entity';

export interface UserRepositoryInterface {
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(userData: any): Promise<User>;
  update(id: string, userData: any): Promise<User>;
  delete(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
  findWithPagination(
    page: number,
    limit: number,
  ): Promise<{
    data: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>;
  findByEmail(email: string): Promise<User | null>;
}
