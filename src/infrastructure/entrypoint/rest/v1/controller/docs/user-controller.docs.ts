import {applyDecorators} from "@nestjs/common";
import {ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse} from "@nestjs/swagger";
import {OpenApiConfig} from "../../../../../config/openapi.config";
import {CreateUserRestRequest} from "../../dto/request/create-user-rest.request";
import {UpdateUserRestRequest} from "../../dto/request/update-user-rest.request";
import {UserRestResponse} from "../../dto/response/user-rest.response";
import {ApiErrorDocs} from "./api-error.docs";

export class UserControllerDocs {

    public static readonly TAG = "Users";

    private static readonly ID_PARAM = ApiParam({name: "id", description: "User identifier.", example: "b3f1c2d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d"});

    private constructor() {}

    public static create(): MethodDecorator {
        return applyDecorators(
            ApiOperation({
                summary: "Register a user (public)",
                description: "Creates a user in PENDING status. An ADMIN must activate it before it can sign in. " +
                    "The id must be unique and the email must not be in use."
            }),
            ApiBody({type: CreateUserRestRequest}),
            ApiResponse({status: 201, description: "User created.", type: UserRestResponse}),
            ApiErrorDocs.badRequest(),
            ApiErrorDocs.conflict("A user with that email already exists."),
            ApiErrorDocs.internalError()
        );
    }

    public static getAll(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "List users (ADMIN, REVIEWER)", description: "Returns all users ordered by name."}),
            ApiResponse({status: 200, description: "List of users. It may be empty.", type: UserRestResponse, isArray: true}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.internalError()
        );
    }

    public static getById(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "Get a user by id (ADMIN, REVIEWER)"}),
            UserControllerDocs.ID_PARAM,
            ApiResponse({status: 200, description: "User found.", type: UserRestResponse}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The user was not found."),
            ApiErrorDocs.internalError()
        );
    }

    public static update(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({
                summary: "Update a user (ADMIN)",
                description: "Updates name, email, role and status. The password changes only if a new one is sent. " +
                    "Use status ACTIVE to activate a newly registered user."
            }),
            UserControllerDocs.ID_PARAM,
            ApiBody({type: UpdateUserRestRequest}),
            ApiResponse({status: 200, description: "User updated.", type: UserRestResponse}),
            ApiErrorDocs.badRequest(),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The user was not found."),
            ApiErrorDocs.conflict("The email belongs to another user."),
            ApiErrorDocs.internalError()
        );
    }

    public static delete(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "Delete a user (ADMIN)"}),
            UserControllerDocs.ID_PARAM,
            ApiResponse({status: 204, description: "User deleted."}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The user was not found."),
            ApiErrorDocs.internalError()
        );
    }
}
