import { DomainException } from './domain.exception';

export class InvalidCredentialsException extends DomainException {
  private static readonly MESSAGE_INVALID_CREDENTIALS = 'Invalid email or password.';
  private static readonly MESSAGE_USER_NOT_ACTIVE = 'Your account is not active. Please contact the administrator.';

  private constructor(message: string) {
    super(message);
  }

  static becauseCredentialsAreInvalid(): InvalidCredentialsException {
    return new InvalidCredentialsException(InvalidCredentialsException.MESSAGE_INVALID_CREDENTIALS);
  }

  static becauseUserIsNotActive(): InvalidCredentialsException {
    return new InvalidCredentialsException(InvalidCredentialsException.MESSAGE_USER_NOT_ACTIVE);
  }
}
