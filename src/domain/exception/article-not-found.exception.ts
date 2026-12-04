import {DomainException} from "./domain.exception";

export class ArticleNotFoundException extends DomainException {
    private static readonly MESSAGE_BY_ID = "The article with id '%s' was not found.";

    private constructor(message: string) {
        super(message);
    }

    static becauseIdWasNotFound(articleId: string): ArticleNotFoundException {
        return new ArticleNotFoundException(ArticleNotFoundException.MESSAGE_BY_ID.replace("%s", articleId));
    }
}
