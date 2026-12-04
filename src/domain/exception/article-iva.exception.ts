import {DomainException} from "./domain.exception";

export class InvalidArticleIvaException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article IVA must not be empty.";
    private static readonly MESSAGE_BELOW_MINIMUM = "The article IVA must be greater than or equal to zero.";
    private static readonly MESSAGE_ABOVE_MAXIMUM = "The article IVA must be less than or equal to one hundred.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleIvaException {
        return new InvalidArticleIvaException(InvalidArticleIvaException.MESSAGE_EMPTY);
    }

    static becauseMustBeGreaterThanOrEqualToZero(): InvalidArticleIvaException {
        return new InvalidArticleIvaException(InvalidArticleIvaException.MESSAGE_BELOW_MINIMUM);
    }

    static becauseMustBeLessThanOrEqualToOneHundred(): InvalidArticleIvaException {
        return new InvalidArticleIvaException(InvalidArticleIvaException.MESSAGE_ABOVE_MAXIMUM);
    }
}
