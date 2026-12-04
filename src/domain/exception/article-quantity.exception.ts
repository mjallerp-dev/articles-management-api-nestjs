import {DomainException} from "./domain.exception";

export class InvalidArticleQuantityException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article quantity must not be empty.";
    private static readonly MESSAGE_NEGATIVE = "The article quantity must be greater than or equal to zero.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleQuantityException {
        return new InvalidArticleQuantityException(InvalidArticleQuantityException.MESSAGE_EMPTY);
    }

    static becauseMustBeGreaterThanOrEqualToZero(): InvalidArticleQuantityException {
        return new InvalidArticleQuantityException(InvalidArticleQuantityException.MESSAGE_NEGATIVE);
    }
}
