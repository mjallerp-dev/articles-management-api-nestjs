import {DomainException} from "./domain.exception";

export class InvalidArticleDescriptionException extends DomainException {
    private static readonly MESSAGE_EMPTY = "The article description must not be empty.";
    private static readonly MESSAGE_TOO_SHORT = "The article description must have at least %d characters.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsEmpty(): InvalidArticleDescriptionException {
        return new InvalidArticleDescriptionException(InvalidArticleDescriptionException.MESSAGE_EMPTY);
    }

    static becauseLengthIsTooShort(minimumLength: number): InvalidArticleDescriptionException {
        return new InvalidArticleDescriptionException(InvalidArticleDescriptionException.MESSAGE_TOO_SHORT.replace("%d", minimumLength.toString()));
    }
}
