import { Injectable, Inject } from '@nestjs/common';
import { User } from '../../core/entities/user.entity';
import { UserMapper } from '../mappers/user.mapper';
import { UserResponseDto } from '../dtos/user-response.dto';
import { PaginationResponseDto } from '../dtos/pagination.dto';
import {
  CreateUserUseCase,
  CreateUserRequest,
} from '../../core/use-cases/create-user.use-case';
import {
  GetUserUseCase,
  GetUserRequest,
} from '../../core/use-cases/get-user.use-case';
import { UserRepositoryInterface } from '../../core/interfaces/user-repository.interface';

@Injectable()
export class UserService {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    @Inject('UserRepositoryInterface')
    private readonly userRepository: UserRepositoryInterface,
  ) {}

  async createUser(createUserDto: CreateUserRequest): Promise<UserResponseDto> {
    const result = await this.createUserUseCase.execute(createUserDto);
    return UserMapper.toResponseDto(result.user);
  }

  async getUserById(id: string): Promise<UserResponseDto> {
    const result = await this.getUserUseCase.execute({ id });
    return UserMapper.toResponseDto(result.user);
  }

  async getAllUsers(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();
    return UserMapper.toResponseDtoList(users);
  }

  async getUsersWithPagination(
    page: number,
    limit: number,
  ): Promise<PaginationResponseDto<UserResponseDto>> {
    const result = await this.userRepository.findWithPagination(page, limit);

    return {
      data: UserMapper.toResponseDtoList(result.data),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }
}
