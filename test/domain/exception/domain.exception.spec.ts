import {UserNotFoundException} from "../../../src/domain/exception/user-not-found.exception";
import {UserAlreadyExistsException} from "../../../src/domain/exception/user-already-exists.exception";
import {InvalidCredentialsException} from "../../../src/domain/exception/invalid-credentials.exception";
import {ArticleNotFoundException} from "../../../src/domain/exception/article-not-found.exception";
import {ArticleAlreadyExistsException} from "../../../src/domain/exception/article-already-exists.exception";
import {InvalidArticleIdException} from "../../../src/domain/exception/article-id.exception";
import {DomainException} from "../../../src/domain/exception/domain.exception";

describe("Domain exceptions", () => {

    it.each([
        [UserNotFoundException.becauseIdWasNotFound("user-1"), "UserNotFoundException", "The user with id 'user-1' was not found."],
        [UserAlreadyExistsException.becauseEmailAlreadyExists("ana@example.com"), "UserAlreadyExistsException", "A user with email 'ana@example.com' already exists."],
        [InvalidCredentialsException.becauseCredentialsAreInvalid(), "InvalidCredentialsException", "Invalid email or password."],
        [InvalidCredentialsException.becauseUserIsNotActive(), "InvalidCredentialsException", "Your account is not active. Please contact the administrator."],
        [ArticleNotFoundException.becauseIdWasNotFound("ART-1"), "ArticleNotFoundException", "The article with id 'ART-1' was not found."],
        [ArticleAlreadyExistsException.becauseIdAlreadyExists("ART-1"), "ArticleAlreadyExistsException", "An article with id 'ART-1' already exists."],
        [InvalidArticleIdException.becauseLengthIsTooShort(3), "InvalidArticleIdException", "The article id must have at least 3 characters."]
    ])("should build %s with its name and message", (exception, name, message) => {
        expect(exception).toBeInstanceOf(DomainException);
        expect(exception).toBeInstanceOf(Error);
        expect(exception.name).toBe(name);
        expect(exception.message).toBe(message);
        expect(exception.cause).toBeUndefined();
    });
});
