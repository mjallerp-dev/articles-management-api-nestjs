import {ArticleFixture} from "../../fixtures/article.fixture";
import {ArticleCategory} from "../../../src/domain/enum/article-category.enum";

describe("ArticleModel", () => {

    it("should create an article with all its value objects", () => {
        const article = ArticleFixture.anArticle();

        expect(article.id.value).toBe(ArticleFixture.ID);
        expect(article.description.value).toBe(ArticleFixture.DESCRIPTION);
        expect(article.provider.value).toBe(ArticleFixture.PROVIDER);
        expect(article.brand.value).toBe(ArticleFixture.BRAND);
        expect(article.model.value).toBe(ArticleFixture.MODEL);
        expect(article.category).toBe(ArticleCategory.ELECTRONICA);
        expect(article.store.value).toBe(ArticleFixture.STORE);
        expect(article.quantity.value).toBe(ArticleFixture.QUANTITY);
        expect(article.purchasePrice.value).toBe(ArticleFixture.PURCHASE_PRICE);
        expect(article.salePrice.value).toBe(ArticleFixture.SALE_PRICE);
        expect(article.iva.value).toBe(ArticleFixture.IVA);
    });
});
