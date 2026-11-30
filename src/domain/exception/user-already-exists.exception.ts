import { DomainException } from './domain.exception';

export class UserAlreadyExistsException extends DomainException {
  private static readonly MESSAGE_EMAIL_EXISTS = "A user with email '%s' already exists.";

  private constructor(message: string) {
    super(message);
  }

  static becauseEmailAlreadyExists(email: string): UserAlreadyExistsException {
    return new UserAlreadyExistsException(UserAlreadyExistsException.MESSAGE_EMAIL_EXISTS.replace('%s', email));
  }
}
