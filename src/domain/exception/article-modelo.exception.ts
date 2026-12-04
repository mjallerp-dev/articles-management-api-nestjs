import {DomainException} from "./domain.exception";

export class InvalidArticleModeloException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article model must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article model must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleModeloException {
        return new InvalidArticleModeloException(InvalidArticleModeloException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleModeloException {
        return new InvalidArticleModeloException(InvalidArticleModeloException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
