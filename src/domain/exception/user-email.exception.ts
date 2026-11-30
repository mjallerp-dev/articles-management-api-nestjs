import { DomainException } from './domain.exception';

export class InvalidUserEmailException extends DomainException {
  private static readonly MESSAGE_EMPTY = 'The user email must not be empty.';
  private static readonly MESSAGE_INVALID_FORMAT = "The user email format is invalid: '%s'.";

  private constructor(message: string) {
    super(message);
  }

  static becauseValueIsEmpty(): InvalidUserEmailException {
    return new InvalidUserEmailException(InvalidUserEmailException.MESSAGE_EMPTY);
  }

  static becauseFormatIsInvalid(email: string): InvalidUserEmailException {
    return new InvalidUserEmailException(InvalidUserEmailException.MESSAGE_INVALID_FORMAT.replace('%s', email));
  }
}
