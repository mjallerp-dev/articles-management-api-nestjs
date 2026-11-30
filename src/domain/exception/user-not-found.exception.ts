import { DomainException } from './domain.exception';

export class UserNotFoundException extends DomainException {
  private static readonly MESSAGE_BY_ID = "The user with id '%s' was not found.";

  private constructor(message: string) {
    super(message);
  }

  static becauseIdWasNotFound(userId: string): UserNotFoundException {
    return new UserNotFoundException(UserNotFoundException.MESSAGE_BY_ID.replace('%s', userId));
  }
}
