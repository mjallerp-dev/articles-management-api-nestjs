import { DomainException } from './domain.exception';

export class InvalidUserRoleException extends DomainException {
  private static readonly MESSAGE_INVALID = "The user role '%s' is not valid.";

  private constructor(message: string) {
    super(message);
  }

  static becauseValueIsInvalid(role: string): InvalidUserRoleException {
    return new InvalidUserRoleException(InvalidUserRoleException.MESSAGE_INVALID.replace('%s', role));
  }
}
