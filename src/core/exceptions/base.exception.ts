export abstract class BaseException extends Error {
  abstract readonly statusCode: number;
  abstract readonly errorCode: string;

  constructor(
    message: string,
    public readonly details?: any,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationException extends BaseException {
  readonly statusCode = 400;
  readonly errorCode = 'VALIDATION_ERROR';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}

export class NotFoundException extends BaseException {
  readonly statusCode = 404;
  readonly errorCode = 'NOT_FOUND';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}

export class ConflictException extends BaseException {
  readonly statusCode = 409;
  readonly errorCode = 'CONFLICT';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}

export class UnauthorizedException extends BaseException {
  readonly statusCode = 401;
  readonly errorCode = 'UNAUTHORIZED';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}

export class ForbiddenException extends BaseException {
  readonly statusCode = 403;
  readonly errorCode = 'FORBIDDEN';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}

export class InternalServerException extends BaseException {
  readonly statusCode = 500;
  readonly errorCode = 'INTERNAL_SERVER_ERROR';

  constructor(message: string, details?: any) {
    super(message, details);
  }
}
