import { UseCase } from '../interfaces/use-case.interface';

export abstract class BaseUseCase<TRequest, TResponse>
  implements UseCase<TRequest, TResponse>
{
  abstract execute(request: TRequest): Promise<TResponse>;

  protected validateRequest(request: TRequest): void {
    if (!request) {
      throw new Error('Request cannot be null or undefined');
    }
  }
}

export abstract class BaseUseCaseWithoutRequest<TResponse>
  implements UseCase<TResponse, TResponse>
{
  abstract execute(): Promise<TResponse>;
}

export abstract class BaseUseCaseWithoutResponse<TRequest>
  implements UseCase<TRequest, void>
{
  abstract execute(request: TRequest): Promise<void>;

  protected validateRequest(request: TRequest): void {
    if (!request) {
      throw new Error('Request cannot be null or undefined');
    }
  }
}
