import {CreateArticleCommand} from "../dto/command/create-article.command";
import {UpdateArticleCommand} from "../dto/command/update-article.command";
import {DeleteArticleCommand} from "../dto/command/delete-article.command";
import {GetArticleByIdQuery} from "../dto/query/get-article-by-id.query";
import {ArticleModel} from "../../../domain/model/article.model";
import {ArticleId} from "../../../domain/value-object/article-id";
import {ArticleDescription} from "../../../domain/value-object/article-description";
import {ArticleProvider} from "../../../domain/value-object/article-provider";
import {ArticleBrand} from "../../../domain/value-object/article-brand";
import {ArticleModelo} from "../../../domain/value-object/article-modelo";
import {ArticleStore} from "../../../domain/value-object/article-store";
import {ArticleQuantity} from "../../../domain/value-object/article-quantity";
import {ArticlePurchasePrice} from "../../../domain/value-object/article-purchase-price";
import {ArticleSalePrice} from "../../../domain/value-object/article-sale-price";
import {ArticleIva} from "../../../domain/value-object/article-iva";
import {ArticleCategory} from "../../../domain/enum/article-category.enum";

export class ArticleApplicationMapper {

    private constructor() {}

    public static fromCreateCommandToModel(command: CreateArticleCommand): ArticleModel {
        return ArticleModel.create(
            new ArticleId(command.id),
            new ArticleDescription(command.description),
            new ArticleProvider(command.provider),
            new ArticleBrand(command.brand),
            new ArticleModelo(command.model),
            ArticleCategory.fromString(command.category),
            new ArticleStore(command.store),
            new ArticleQuantity(command.quantity),
            new ArticlePurchasePrice(command.purchasePrice),
            new ArticleSalePrice(command.salePrice),
            new ArticleIva(command.iva)
        );
    }

    public static fromUpdateCommandToModel(command: UpdateArticleCommand): ArticleModel {
        return new ArticleModel(
            new ArticleId(command.id),
            new ArticleDescription(command.description),
            new ArticleProvider(command.provider),
            new ArticleBrand(command.brand),
            new ArticleModelo(command.model),
            ArticleCategory.fromString(command.category),
            new ArticleStore(command.store),
            new ArticleQuantity(command.quantity),
            new ArticlePurchasePrice(command.purchasePrice),
            new ArticleSalePrice(command.salePrice),
            new ArticleIva(command.iva)
        );
    }

    public static fromGetArticleByIdQueryToArticleId(query: GetArticleByIdQuery): ArticleId {
        return new ArticleId(query.id);
    }

    public static fromDeleteCommandToArticleId(command: DeleteArticleCommand): ArticleId {
        return new ArticleId(command.id);
    }
}
