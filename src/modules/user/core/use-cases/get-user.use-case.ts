import { Injectable, Inject } from '@nestjs/common';
import { BaseUseCase } from '../../../../core/use-cases/base.use-case';
import { User } from '../entities/user.entity';
import { UserRepositoryInterface } from '../interfaces/user-repository.interface';
import { NotFoundException } from '../../../../core/exceptions/base.exception';

export interface GetUserRequest {
  id: string;
}

export interface GetUserResponse {
  user: User;
}

@Injectable()
export class GetUserUseCase extends BaseUseCase<
  GetUserRequest,
  GetUserResponse
> {
  constructor(
    @Inject('UserRepositoryInterface')
    private readonly userRepository: UserRepositoryInterface,
  ) {
    super();
  }

  async execute(request: GetUserRequest): Promise<GetUserResponse> {
    this.validateRequest(request);

    const user = await this.userRepository.findById(request.id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return { user };
  }
}
