import { Module } from '@nestjs/common';
import { UserController } from './presentation/controllers/user.controller';
import { UserService } from './application/services/user.service';
import { CreateUserUseCase } from './core/use-cases/create-user.use-case';
import { GetUserUseCase } from './core/use-cases/get-user.use-case';
import { UserRepositoryImpl } from './infrastructure/repositories/user.repository.impl';
import { UserRepositoryInterface } from './core/interfaces/user-repository.interface';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    CreateUserUseCase,
    GetUserUseCase,
    {
      provide: 'UserRepositoryInterface',
      useClass: UserRepositoryImpl,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
