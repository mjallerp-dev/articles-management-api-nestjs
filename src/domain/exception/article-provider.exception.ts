import {DomainException} from "./domain.exception";

export class InvalidArticleProviderException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article provider must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article provider must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleProviderException {
        return new InvalidArticleProviderException(InvalidArticleProviderException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleProviderException {
        return new InvalidArticleProviderException(InvalidArticleProviderException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
