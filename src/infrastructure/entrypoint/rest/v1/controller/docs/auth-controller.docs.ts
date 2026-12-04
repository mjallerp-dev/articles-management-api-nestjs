import {applyDecorators} from "@nestjs/common";
import {ApiBody, ApiOperation, ApiResponse} from "@nestjs/swagger";
import {LoginRestRequest} from "../../dto/request/login-rest.request";
import {LoginRestResponse} from "../../dto/response/login-rest.response";
import {ApiErrorDocs} from "./api-error.docs";

export class AuthControllerDocs {

    public static readonly TAG = "Auth";

    private constructor() {}

    public static login(): MethodDecorator {
        return applyDecorators(
            ApiOperation({
                summary: "Sign in and get a JWT (public)",
                description: "Returns an access token. Send it in the header Authorization: Bearer <token>, " +
                    "or paste it in the Authorize button of this page. Only ACTIVE users can sign in."
            }),
            ApiBody({type: LoginRestRequest}),
            ApiResponse({status: 200, description: "Valid credentials.", type: LoginRestResponse}),
            ApiErrorDocs.badRequest(),
            ApiErrorDocs.unauthorized("Invalid email or password, or the account is not active."),
            ApiErrorDocs.internalError()
        );
    }
}
