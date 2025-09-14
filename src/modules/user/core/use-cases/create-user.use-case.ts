import { Injectable, Inject } from '@nestjs/common';
import { BaseUseCase } from '../../../../core/use-cases/base.use-case';
import { User } from '../entities/user.entity';
import { UserRepositoryInterface } from '../interfaces/user-repository.interface';
import { ConflictException } from '../../../../core/exceptions/base.exception';

export interface CreateUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  isActive?: boolean;
}

export interface CreateUserResponse {
  user: User;
}

@Injectable()
export class CreateUserUseCase extends BaseUseCase<
  CreateUserRequest,
  CreateUserResponse
> {
  constructor(
    @Inject('UserRepositoryInterface')
    private readonly userRepository: UserRepositoryInterface,
  ) {
    super();
  }

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    this.validateRequest(request);

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(request.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user = await this.userRepository.create({
      email: request.email,
      firstName: request.firstName,
      lastName: request.lastName,
      password: request.password,
      isActive: request.isActive ?? true,
    } as any);

    return { user };
  }
}
