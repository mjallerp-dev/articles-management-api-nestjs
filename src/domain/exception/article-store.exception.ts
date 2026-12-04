import {DomainException} from "./domain.exception";

export class InvalidArticleStoreException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article store must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article store must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleStoreException {
        return new InvalidArticleStoreException(InvalidArticleStoreException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleStoreException {
        return new InvalidArticleStoreException(InvalidArticleStoreException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
