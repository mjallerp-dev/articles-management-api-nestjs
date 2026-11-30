import {DomainException} from "./domain.exception";

export class InvalidUserIdException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The user ID must not be empty.";

    private constructor (message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidUserIdException {
        return new InvalidUserIdException(InvalidUserIdException.MESSAGE_EMPTY);
    }
}