import {PersistenceException} from "../../../../../src/infrastructure/adapter/persistence/exception/persistence.exception";

describe("PersistenceException", () => {

    const cause = new Error("connection lost");

    it.each([
        [PersistenceException.becauseSaveFailed("u1", cause), "Failed to save user with ID: 'u1'."],
        [PersistenceException.becauseUpdateFailed("u1", cause), "Failed to update user with ID: 'u1'."],
        [PersistenceException.becauseFindByIdFailed("u1", cause), "Failed to find user with ID: 'u1'."],
        [PersistenceException.becauseFindByEmailFailed("a@b.co", cause), "Failed to find user with email: 'a@b.co'."],
        [PersistenceException.becauseFindAllFailed(cause), "Failed to retrieve all users."],
        [PersistenceException.becauseDeleteFailed("u1", cause), "Failed to delete user with ID: 'u1'."],
        [PersistenceException.becauseArticleSaveFailed("A1", cause), "Failed to save article with ID: 'A1'."],
        [PersistenceException.becauseArticleUpdateFailed("A1", cause), "Failed to update article with ID: 'A1'."],
        [PersistenceException.becauseArticleFindByIdFailed("A1", cause), "Failed to find article with ID: 'A1'."],
        [PersistenceException.becauseArticleFindAllFailed(cause), "Failed to retrieve all articles."],
        [PersistenceException.becauseArticleDeleteFailed("A1", cause), "Failed to delete article with ID: 'A1'."]
    ])("should build the message %#", (exception, message) => {
        expect(exception.name).toBe("PersistenceException");
        expect(exception.message).toBe(message);
        expect(exception.cause).toBe(cause);
    });
});
