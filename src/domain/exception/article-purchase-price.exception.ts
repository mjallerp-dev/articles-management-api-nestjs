import {DomainException} from "./domain.exception";

export class InvalidArticlePurchasePriceException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article purchase price must not be empty.";
    private static readonly MESSAGE_NOT_POSITIVE = "The article purchase price must be greater than zero.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticlePurchasePriceException {
        return new InvalidArticlePurchasePriceException(InvalidArticlePurchasePriceException.MESSAGE_EMPTY);
    }

    static becauseMustBeGreaterThanZero(): InvalidArticlePurchasePriceException {
        return new InvalidArticlePurchasePriceException(InvalidArticlePurchasePriceException.MESSAGE_NOT_POSITIVE);
    }
}
