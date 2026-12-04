import {ArgumentsHost, BadRequestException, Catch, ExceptionFilter, HttpException, HttpStatus, Logger} from "@nestjs/common";
import {Response} from "express";
import {ApiErrorResponse} from "../dto/response/api-error.response";
import {DomainException} from "../../../../../domain/exception/domain.exception";
import {UserNotFoundException} from "../../../../../domain/exception/user-not-found.exception";
import {UserAlreadyExistsException} from "../../../../../domain/exception/user-already-exists.exception";
import {InvalidCredentialsException} from "../../../../../domain/exception/invalid-credentials.exception";
import {ArticleNotFoundException} from "../../../../../domain/exception/article-not-found.exception";
import {ArticleAlreadyExistsException} from "../../../../../domain/exception/article-already-exists.exception";
import {PersistenceException} from "../../../../adapter/persistence/exception/persistence.exception";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {

    private static readonly MESSAGE_INVALID_JSON = "The request body is not valid JSON.";
    private static readonly MESSAGE_PERSISTENCE = "Persistence error.";
    private static readonly MESSAGE_INTERNAL = "Internal server error.";
    private static readonly BODY_PARSE_ERROR_TYPE = "entity.parse.failed";

    private static readonly logger = new Logger(GlobalExceptionFilter.name);

    public catch(exception: unknown, host: ArgumentsHost): void {
        const response = host.switchToHttp().getResponse<Response>();
        const error = GlobalExceptionFilter.toApiError(exception);
        response.status(error.status).json(error);
    }

    private static toApiError(exception: unknown): ApiErrorResponse {
        if (exception instanceof UserNotFoundException || exception instanceof ArticleNotFoundException) {
            return new ApiErrorResponse(HttpStatus.NOT_FOUND, exception.message);
        }
        if (exception instanceof UserAlreadyExistsException || exception instanceof ArticleAlreadyExistsException) {
            return new ApiErrorResponse(HttpStatus.CONFLICT, exception.message);
        }
        if (exception instanceof InvalidCredentialsException) {
            return new ApiErrorResponse(HttpStatus.UNAUTHORIZED, exception.message);
        }
        if (exception instanceof DomainException) {
            return new ApiErrorResponse(HttpStatus.BAD_REQUEST, exception.message);
        }
        if (GlobalExceptionFilter.isInvalidJson(exception)) {
            return new ApiErrorResponse(HttpStatus.BAD_REQUEST, GlobalExceptionFilter.MESSAGE_INVALID_JSON);
        }
        if (exception instanceof BadRequestException) {
            return new ApiErrorResponse(HttpStatus.BAD_REQUEST, GlobalExceptionFilter.extractMessage(exception));
        }
        if (exception instanceof HttpException) {
            return new ApiErrorResponse(exception.getStatus(), GlobalExceptionFilter.extractMessage(exception));
        }
        if (exception instanceof PersistenceException) {
            GlobalExceptionFilter.logger.error(exception.message, (exception.cause as Error | undefined)?.stack);
            return new ApiErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, GlobalExceptionFilter.MESSAGE_PERSISTENCE);
        }
        GlobalExceptionFilter.logger.error(String(exception), (exception as Error | undefined)?.stack);
        return new ApiErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, GlobalExceptionFilter.MESSAGE_INTERNAL);
    }

    private static isInvalidJson(exception: unknown): boolean {
        if (exception instanceof SyntaxError) {
            return true;
        }
        const cause = exception instanceof HttpException ? exception.cause : exception;
        return (cause as {type?: string} | null)?.type === GlobalExceptionFilter.BODY_PARSE_ERROR_TYPE;
    }

    private static extractMessage(exception: HttpException): string {
        const body = exception.getResponse();
        if (typeof body === "string") {
            return body;
        }
        const message = (body as {message?: string | string[]}).message;
        if (Array.isArray(message)) {
            return message.join(", ");
        }
        return message ?? exception.message;
    }
}
