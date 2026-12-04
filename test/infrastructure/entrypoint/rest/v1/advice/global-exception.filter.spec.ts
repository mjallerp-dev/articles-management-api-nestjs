import {ArgumentsHost, BadRequestException, ForbiddenException, HttpException, Logger, NotFoundException} from "@nestjs/common";
import {GlobalExceptionFilter} from "../../../../../../src/infrastructure/entrypoint/rest/v1/advice/global-exception.filter";
import {PersistenceException} from "../../../../../../src/infrastructure/adapter/persistence/exception/persistence.exception";
import {UserNotFoundException} from "../../../../../../src/domain/exception/user-not-found.exception";
import {ArticleNotFoundException} from "../../../../../../src/domain/exception/article-not-found.exception";
import {UserAlreadyExistsException} from "../../../../../../src/domain/exception/user-already-exists.exception";
import {ArticleAlreadyExistsException} from "../../../../../../src/domain/exception/article-already-exists.exception";
import {InvalidCredentialsException} from "../../../../../../src/domain/exception/invalid-credentials.exception";
import {InvalidArticleIvaException} from "../../../../../../src/domain/exception/article-iva.exception";

describe("GlobalExceptionFilter", () => {

    const filter = new GlobalExceptionFilter();

    let status: jest.Mock;
    let json: jest.Mock;
    let host: ArgumentsHost;
    let errorSpy: jest.SpyInstance;

    beforeEach(() => {
        json = jest.fn();
        status = jest.fn().mockReturnValue({json});
        host = {switchToHttp: () => ({getResponse: () => ({status})})} as unknown as ArgumentsHost;
        errorSpy = jest.spyOn(Logger.prototype, "error").mockImplementation(() => undefined);
    });

    afterEach(() => errorSpy.mockRestore());

    const handle = (exception: unknown): {status: number; message: string} => {
        filter.catch(exception, host);
        const body = json.mock.calls[0][0] as {status: number; message: string};
        expect(status).toHaveBeenCalledWith(body.status);
        return body;
    };

    it.each([
        [UserNotFoundException.becauseIdWasNotFound("u1"), 404],
        [ArticleNotFoundException.becauseIdWasNotFound("A1"), 404],
        [UserAlreadyExistsException.becauseEmailAlreadyExists("a@b.co"), 409],
        [ArticleAlreadyExistsException.becauseIdAlreadyExists("A1"), 409],
        [InvalidCredentialsException.becauseCredentialsAreInvalid(), 401],
        [InvalidArticleIvaException.becauseMustBeLessThanOrEqualToOneHundred(), 400]
    ])("should map %s to HTTP %p with its message", (exception, expectedStatus) => {
        expect(handle(exception)).toEqual({status: expectedStatus, message: (exception as Error).message});
    });

    it("should join the validation messages", () => {
        expect(handle(new BadRequestException(["a is wrong", "b is wrong"]))).toEqual({status: 400, message: "a is wrong, b is wrong"});
    });

    it.each([
        [new SyntaxError("Unexpected token")],
        [new BadRequestException("bad", {cause: {type: "entity.parse.failed"}})],
        [Object.assign(new Error("parse"), {type: "entity.parse.failed"})]
    ])("should answer the invalid JSON message %#", (exception) => {
        expect(handle(exception)).toEqual({status: 400, message: "The request body is not valid JSON."});
    });

    it("should keep the status and message of other HTTP exceptions", () => {
        expect(handle(new ForbiddenException("No way"))).toEqual({status: 403, message: "No way"});
        json.mockClear();
        expect(handle(new NotFoundException())).toEqual({status: 404, message: "Not Found"});
        json.mockClear();
        expect(handle(new HttpException("Plain text body", 418))).toEqual({status: 418, message: "Plain text body"});
        json.mockClear();
        expect(handle(new HttpException({error: "no message"}, 429))).toEqual({status: 429, message: "Http Exception"});
    });

    it("should hide persistence details behind a generic 500 and log them", () => {
        const exception = PersistenceException.becauseArticleFindAllFailed(new Error("password authentication failed"));

        expect(handle(exception)).toEqual({status: 500, message: "Persistence error."});
        expect(errorSpy).toHaveBeenCalledWith("Failed to retrieve all articles.", expect.any(String));
    });

    it.each([new Error("internal detail"), "a thrown string", null])("should hide unexpected errors behind a generic 500 (%p)", (exception) => {
        expect(handle(exception)).toEqual({status: 500, message: "Internal server error."});
        expect(errorSpy).toHaveBeenCalled();
    });
});
