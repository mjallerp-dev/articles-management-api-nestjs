import {INestApplication} from "@nestjs/common";
import {DocumentBuilder, SwaggerModule} from "@nestjs/swagger";

export class OpenApiConfig {

    public static readonly BEARER_AUTH = "bearerAuth";

    private static readonly SWAGGER_PATH = "swagger";
    private static readonly TITLE = "Articles Management API";
    private static readonly DESCRIPTION =
        "REST API for users and articles management, built with NestJS and hexagonal architecture. " +
        "Sign in with POST /api/v1/auth/login, copy the accessToken and paste it in the Authorize button.";
    private static readonly VERSION = "1.0.0";
    private static readonly BEARER_DESCRIPTION = "JWT obtained from POST /api/v1/auth/login. Paste only the token.";

    private constructor() {}

    public static setup(app: INestApplication): void {
        const config = new DocumentBuilder()
            .setTitle(OpenApiConfig.TITLE)
            .setDescription(OpenApiConfig.DESCRIPTION)
            .setVersion(OpenApiConfig.VERSION)
            .addBearerAuth(
                {type: "http", scheme: "bearer", bearerFormat: "JWT", description: OpenApiConfig.BEARER_DESCRIPTION},
                OpenApiConfig.BEARER_AUTH
            )
            .build();
        const document = SwaggerModule.createDocument(app, config);
        SwaggerModule.setup(OpenApiConfig.SWAGGER_PATH, app, document, {
            swaggerOptions: {persistAuthorization: true}
        });
    }
}
