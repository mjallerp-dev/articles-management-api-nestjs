import {DomainException} from "./domain.exception";

export class InvalidArticleSalePriceException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article sale price must not be empty.";
    private static readonly MESSAGE_NOT_POSITIVE = "The article sale price must be greater than zero.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleSalePriceException {
        return new InvalidArticleSalePriceException(InvalidArticleSalePriceException.MESSAGE_EMPTY);
    }

    static becauseMustBeGreaterThanZero(): InvalidArticleSalePriceException {
        return new InvalidArticleSalePriceException(InvalidArticleSalePriceException.MESSAGE_NOT_POSITIVE);
    }
}
