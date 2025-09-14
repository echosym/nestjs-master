export interface UseCase<TRequest, TResponse> {
  execute(request: TRequest): Promise<TResponse>;
}

export interface UseCaseWithoutRequest<TResponse> {
  execute(): Promise<TResponse>;
}

export interface UseCaseWithoutResponse<TRequest> {
  execute(request: TRequest): Promise<void>;
}

export interface UseCaseWithoutRequestAndResponse {
  execute(): Promise<void>;
}
