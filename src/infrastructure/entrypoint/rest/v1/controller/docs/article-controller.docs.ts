import {applyDecorators} from "@nestjs/common";
import {ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse} from "@nestjs/swagger";
import {OpenApiConfig} from "../../../../../config/openapi.config";
import {CreateArticleRestRequest} from "../../dto/request/create-article-rest.request";
import {UpdateArticleRestRequest} from "../../dto/request/update-article-rest.request";
import {ArticleRestResponse} from "../../dto/response/article-rest.response";
import {ApiErrorDocs} from "./api-error.docs";

export class ArticleControllerDocs {

    public static readonly TAG = "Articles";

    private static readonly ID_PARAM = ApiParam({name: "id", description: "Article identifier.", example: "ART-0001"});

    private constructor() {}

    public static create(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({
                summary: "Create an article (ADMIN)",
                description: "Registers an article. The id must be unique. Prices and IVA are rounded to 2 decimals."
            }),
            ApiBody({type: CreateArticleRestRequest}),
            ApiResponse({status: 201, description: "Article created.", type: ArticleRestResponse}),
            ApiErrorDocs.badRequest(),
            ApiErrorDocs.secured(),
            ApiErrorDocs.conflict("An article with that id already exists."),
            ApiErrorDocs.internalError()
        );
    }

    public static getAll(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "List articles (ADMIN, REVIEWER, MEMBER)", description: "Returns all articles ordered by description."}),
            ApiResponse({status: 200, description: "List of articles. It may be empty.", type: ArticleRestResponse, isArray: true}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.internalError()
        );
    }

    public static getById(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "Get an article by id (ADMIN, REVIEWER, MEMBER)"}),
            ArticleControllerDocs.ID_PARAM,
            ApiResponse({status: 200, description: "Article found.", type: ArticleRestResponse}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The article was not found."),
            ApiErrorDocs.internalError()
        );
    }

    public static update(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "Update an article (ADMIN)", description: "Replaces all the article data. The id comes from the URL."}),
            ArticleControllerDocs.ID_PARAM,
            ApiBody({type: UpdateArticleRestRequest}),
            ApiResponse({status: 200, description: "Article updated.", type: ArticleRestResponse}),
            ApiErrorDocs.badRequest(),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The article was not found."),
            ApiErrorDocs.internalError()
        );
    }

    public static delete(): MethodDecorator {
        return applyDecorators(
            ApiBearerAuth(OpenApiConfig.BEARER_AUTH),
            ApiOperation({summary: "Delete an article (ADMIN)"}),
            ArticleControllerDocs.ID_PARAM,
            ApiResponse({status: 204, description: "Article deleted."}),
            ApiErrorDocs.secured(),
            ApiErrorDocs.notFound("The article was not found."),
            ApiErrorDocs.internalError()
        );
    }
}
