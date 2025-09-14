import { BaseEntity } from '../entities/base.entity';

export interface Repository<T extends BaseEntity> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(entity: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T>;
  update(
    id: string,
    entity: Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<T>;
  delete(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
}

export interface RepositoryWithPagination<T extends BaseEntity>
  extends Repository<T> {
  findWithPagination(
    page: number,
    limit: number,
  ): Promise<{
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>;
}
