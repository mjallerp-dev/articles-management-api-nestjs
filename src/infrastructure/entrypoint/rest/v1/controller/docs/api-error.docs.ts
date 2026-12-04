import {applyDecorators} from "@nestjs/common";
import {ApiResponse} from "@nestjs/swagger";
import {ApiErrorResponse} from "../../dto/response/api-error.response";

export class ApiErrorDocs {

    private constructor() {}

    public static badRequest(description = "Invalid input data or a domain rule was violated."): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 400, description, type: ApiErrorResponse});
    }

    public static unauthorized(description = "Missing, invalid or expired token."): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 401, description, type: ApiErrorResponse});
    }

    public static forbidden(description = "The user role is not allowed to perform this operation."): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 403, description, type: ApiErrorResponse});
    }

    public static notFound(description = "The resource was not found."): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 404, description, type: ApiErrorResponse});
    }

    public static conflict(description: string): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 409, description, type: ApiErrorResponse});
    }

    public static internalError(): MethodDecorator & ClassDecorator {
        return ApiResponse({status: 500, description: "Internal server error.", type: ApiErrorResponse});
    }

    public static secured(): MethodDecorator & ClassDecorator {
        return applyDecorators(ApiErrorDocs.unauthorized(), ApiErrorDocs.forbidden()) as MethodDecorator & ClassDecorator;
    }
}
