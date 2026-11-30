import { DomainException } from './domain.exception';

export class InvalidUserStatusException extends DomainException {
  private static readonly MESSAGE_INVALID = "The user status '%s' is not valid.";

  private constructor(message: string) {
    super(message);
  }

  static becauseValueIsInvalid(status: string): InvalidUserStatusException {
    return new InvalidUserStatusException(InvalidUserStatusException.MESSAGE_INVALID.replace('%s', status));
  }
}
