import {DomainException} from "./domain.exception";

export class InvalidUserNameException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The user name must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The user name must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidUserNameException {
        return new InvalidUserNameException(InvalidUserNameException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidUserNameException {
        return new InvalidUserNameException(InvalidUserNameException.MESSAGE_TOO_SHORT.replace("%d",minimumLength.toString()));
    }
}