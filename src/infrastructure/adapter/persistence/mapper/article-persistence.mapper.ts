import {ArticlePersistenceDto} from "../dto/article-persistence.dto";
import {ArticleEntity} from "../entity/article.entity";
import {ArticleModel} from "../../../../domain/model/article.model";
import {ArticleId} from "../../../../domain/value-object/article-id";
import {ArticleDescription} from "../../../../domain/value-object/article-description";
import {ArticleProvider} from "../../../../domain/value-object/article-provider";
import {ArticleBrand} from "../../../../domain/value-object/article-brand";
import {ArticleModelo} from "../../../../domain/value-object/article-modelo";
import {ArticleStore} from "../../../../domain/value-object/article-store";
import {ArticleQuantity} from "../../../../domain/value-object/article-quantity";
import {ArticlePurchasePrice} from "../../../../domain/value-object/article-purchase-price";
import {ArticleSalePrice} from "../../../../domain/value-object/article-sale-price";
import {ArticleIva} from "../../../../domain/value-object/article-iva";
import {ArticleCategory} from "../../../../domain/enum/article-category.enum";

export class ArticlePersistenceMapper {

    private constructor() {}

    public static fromModelToDto(article: ArticleModel): ArticlePersistenceDto {
        return new ArticlePersistenceDto(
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

    public static fromEntityToModel(entity: ArticleEntity): ArticleModel {
        return new ArticleModel(
            new ArticleId(entity.id),
            new ArticleDescription(entity.description),
            new ArticleProvider(entity.provider),
            new ArticleBrand(entity.brand),
            new ArticleModelo(entity.model),
            ArticleCategory.fromString(entity.category),
            new ArticleStore(entity.store),
            new ArticleQuantity(Number(entity.quantity)),
            new ArticlePurchasePrice(Number(entity.purchase_price)),
            new ArticleSalePrice(Number(entity.sale_price)),
            new ArticleIva(Number(entity.iva))
        );
    }

    public static fromEntitiesToModels(entities: ArticleEntity[]): ArticleModel[] {
        return entities.map((entity) => ArticlePersistenceMapper.fromEntityToModel(entity));
    }
}
