import {CreateArticleRestRequest} from "../dto/request/create-article-rest.request";
import {UpdateArticleRestRequest} from "../dto/request/update-article-rest.request";
import {ArticleRestResponse} from "../dto/response/article-rest.response";
import {CreateArticleCommand} from "../../../../../application/service/dto/command/create-article.command";
import {UpdateArticleCommand} from "../../../../../application/service/dto/command/update-article.command";
import {DeleteArticleCommand} from "../../../../../application/service/dto/command/delete-article.command";
import {GetArticleByIdQuery} from "../../../../../application/service/dto/query/get-article-by-id.query";
import {ArticleModel} from "../../../../../domain/model/article.model";

export class ArticleRestMapper {

    private constructor() {}

    public static toCreateCommand(request: CreateArticleRestRequest): CreateArticleCommand {
        return new CreateArticleCommand(
            request.id,
            request.description,
            request.provider,
            request.brand,
            request.model,
            request.category,
            request.store,
            request.quantity,
            request.purchasePrice,
            request.salePrice,
            request.iva
        );
    }

    public static toUpdateCommand(id: string, request: UpdateArticleRestRequest): UpdateArticleCommand {
        return new UpdateArticleCommand(
            id,
            request.description,
            request.provider,
            request.brand,
            request.model,
            request.category,
            request.store,
            request.quantity,
            request.purchasePrice,
            request.salePrice,
            request.iva
        );
    }

    public static toGetByIdQuery(id: string): GetArticleByIdQuery {
        return new GetArticleByIdQuery(id);
    }

    public static toDeleteCommand(id: string): DeleteArticleCommand {
        return new DeleteArticleCommand(id);
    }

    public static toResponse(article: ArticleModel): ArticleRestResponse {
        return new ArticleRestResponse(
            article.id.value,
            article.description.value,
            article.provider.value,
            article.brand.value,
            article.model.value,
            article.category,
            article.store.value,
            article.quantity.value,
            article.purchasePrice.value,
            article.salePrice.value,
            article.iva.value
        );
    }

    public static toResponseList(articles: ArticleModel[]): ArticleRestResponse[] {
        return articles.map((article) => ArticleRestMapper.toResponse(article));
    }
}
