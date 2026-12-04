import {DomainException} from "./domain.exception";

export class ArticleAlreadyExistsException extends DomainException {
    private static readonly MESSAGE_ID_EXISTS = "An article with id '%s' already exists.";

    private constructor(message: string) {
        super(message);
    }

    static becauseIdAlreadyExists(articleId: string): ArticleAlreadyExistsException {
        return new ArticleAlreadyExistsException(ArticleAlreadyExistsException.MESSAGE_ID_EXISTS.replace("%s", articleId));
    }
}
