import {ArticleModel} from "../../src/domain/model/article.model";
import {ArticleId} from "../../src/domain/value-object/article-id";
import {ArticleDescription} from "../../src/domain/value-object/article-description";
import {ArticleProvider} from "../../src/domain/value-object/article-provider";
import {ArticleBrand} from "../../src/domain/value-object/article-brand";
import {ArticleModelo} from "../../src/domain/value-object/article-modelo";
import {ArticleStore} from "../../src/domain/value-object/article-store";
import {ArticleQuantity} from "../../src/domain/value-object/article-quantity";
import {ArticlePurchasePrice} from "../../src/domain/value-object/article-purchase-price";
import {ArticleSalePrice} from "../../src/domain/value-object/article-sale-price";
import {ArticleIva} from "../../src/domain/value-object/article-iva";
import {ArticleCategory} from "../../src/domain/enum/article-category.enum";

export class ArticleFixture {

    public static readonly ID = "ART-0001";
    public static readonly DESCRIPTION = "Laptop 14 inches";
    public static readonly PROVIDER = "Tech Supplies";
    public static readonly BRAND = "Lenovo";
    public static readonly MODEL = "IdeaPad 3";
    public static readonly CATEGORY = ArticleCategory.ELECTRONICA;
    public static readonly STORE = "Main Store";
    public static readonly QUANTITY = 10;
    public static readonly PURCHASE_PRICE = 1500.5;
    public static readonly SALE_PRICE = 1999.99;
    public static readonly IVA = 19;

    private constructor() {}

    public static anArticle(id: string = ArticleFixture.ID): ArticleModel {
        return ArticleModel.create(
            new ArticleId(id),
            new ArticleDescription(ArticleFixture.DESCRIPTION),
            new ArticleProvider(ArticleFixture.PROVIDER),
            new ArticleBrand(ArticleFixture.BRAND),
            new ArticleModelo(ArticleFixture.MODEL),
            ArticleFixture.CATEGORY,
            new ArticleStore(ArticleFixture.STORE),
            new ArticleQuantity(ArticleFixture.QUANTITY),
            new ArticlePurchasePrice(ArticleFixture.PURCHASE_PRICE),
            new ArticleSalePrice(ArticleFixture.SALE_PRICE),
            new ArticleIva(ArticleFixture.IVA)
        );
    }
}
