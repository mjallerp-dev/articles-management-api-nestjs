export class PersistenceException extends Error {

    private static readonly MESSAGE_SAVE = "Failed to save user with ID: '%s'.";
    private static readonly MESSAGE_UPDATE = "Failed to update user with ID: '%s'.";
    private static readonly MESSAGE_FIND = "Failed to find user with ID: '%s'.";
    private static readonly MESSAGE_EMAIL = "Failed to find user with email: '%s'.";
    private static readonly MESSAGE_ALL = "Failed to retrieve all users.";
    private static readonly MESSAGE_DELETE = "Failed to delete user with ID: '%s'.";
    private static readonly MESSAGE_ARTICLE_SAVE = "Failed to save article with ID: '%s'.";
    private static readonly MESSAGE_ARTICLE_UPDATE = "Failed to update article with ID: '%s'.";
    private static readonly MESSAGE_ARTICLE_FIND = "Failed to find article with ID: '%s'.";
    private static readonly MESSAGE_ARTICLE_ALL = "Failed to retrieve all articles.";
    private static readonly MESSAGE_ARTICLE_DELETE = "Failed to delete article with ID: '%s'.";

    private constructor(message: string, cause: unknown) {
        super(message, {cause});
        this.name = PersistenceException.name;
    }

    public static becauseSaveFailed(userId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_SAVE.replace("%s", userId), cause);
    }

    public static becauseUpdateFailed(userId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_UPDATE.replace("%s", userId), cause);
    }

    public static becauseFindByIdFailed(userId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_FIND.replace("%s", userId), cause);
    }

    public static becauseFindByEmailFailed(email: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_EMAIL.replace("%s", email), cause);
    }

    public static becauseFindAllFailed(cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ALL, cause);
    }

    public static becauseDeleteFailed(userId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_DELETE.replace("%s", userId), cause);
    }

    public static becauseArticleSaveFailed(articleId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ARTICLE_SAVE.replace("%s", articleId), cause);
    }

    public static becauseArticleUpdateFailed(articleId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ARTICLE_UPDATE.replace("%s", articleId), cause);
    }

    public static becauseArticleFindByIdFailed(articleId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ARTICLE_FIND.replace("%s", articleId), cause);
    }

    public static becauseArticleFindAllFailed(cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ARTICLE_ALL, cause);
    }

    public static becauseArticleDeleteFailed(articleId: string, cause: unknown): PersistenceException {
        return new PersistenceException(PersistenceException.MESSAGE_ARTICLE_DELETE.replace("%s", articleId), cause);
    }
}
