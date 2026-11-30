import {DomainException} from "./domain.exception";

export class InvalidUserPasswordException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The user password must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The user password must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidUserPasswordException {
        return new InvalidUserPasswordException(InvalidUserPasswordException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidUserPasswordException {
        return new InvalidUserPasswordException(InvalidUserPasswordException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}