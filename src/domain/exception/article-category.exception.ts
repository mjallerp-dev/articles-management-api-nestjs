import {DomainException} from "./domain.exception";

export class InvalidArticleCategoryException extends DomainException {
    private static readonly MESSAGE_INVALID = "The article category '%s' is not valid.";

    private constructor(message: string) {
        super(message);
    }

    static becauseValueIsInvalid(category: string): InvalidArticleCategoryException {
        return new InvalidArticleCategoryException(InvalidArticleCategoryException.MESSAGE_INVALID.replace("%s", category));
    }
}
