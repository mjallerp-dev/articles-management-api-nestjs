import {DomainException} from "./domain.exception";

export class InvalidArticleIdException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article id must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article id must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleIdException {
        return new InvalidArticleIdException(InvalidArticleIdException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleIdException {
        return new InvalidArticleIdException(InvalidArticleIdException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
