import {DomainException} from "./domain.exception";

export class InvalidArticleBrandException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article brand must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article brand must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleBrandException {
        return new InvalidArticleBrandException(InvalidArticleBrandException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleBrandException {
        return new InvalidArticleBrandException(InvalidArticleBrandException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
