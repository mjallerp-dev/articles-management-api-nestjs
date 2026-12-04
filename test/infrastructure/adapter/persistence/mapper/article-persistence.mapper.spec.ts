import {ArticlePersistenceMapper} from "../../../../../src/infrastructure/adapter/persistence/mapper/article-persistence.mapper";
import {ArticleCategory} from "../../../../../src/domain/enum/article-category.enum";
import {InvalidArticleCategoryException} from "../../../../../src/domain/exception/article-category.exception";
import {ArticleFixture} from "../../../../fixtures/article.fixture";
import {EntityFixture} from "../../../../fixtures/entity.fixture";
import {thrownBy} from "../../../../fixtures/error.fixture";

describe("ArticlePersistenceMapper", () => {

    it("should map the model to the persistence dto", () => {
        expect(ArticlePersistenceMapper.fromModelToDto(ArticleFixture.anArticle())).toEqual({
            id: "ART-0001",
            description: "Laptop 14 inches",
            provider: "Tech Supplies",
            brand: "Lenovo",
            model: "IdeaPad 3",
            category: "electronica",
            store: "Main Store",
            quantity: 10,
            purchasePrice: 1500.5,
            salePrice: 1999.99,
            iva: 19
        });
    });

    it("should convert the NUMERIC strings returned by pg into numbers", () => {
        const article = ArticlePersistenceMapper.fromEntityToModel(EntityFixture.anArticleEntity());

        expect(article.category).toBe(ArticleCategory.ELECTRONICA);
        expect(article.quantity.value).toBe(10);
        expect(article.purchasePrice.value).toBe(1500.5);
        expect(article.salePrice.value).toBe(1999.99);
        expect(article.iva.value).toBe(19);
    });

    it("should map a list of entities", () => {
        const entities = [EntityFixture.anArticleEntity(), EntityFixture.anArticleEntity({id: "ART-0002"})];

        const articles = ArticlePersistenceMapper.fromEntitiesToModels(entities);

        expect(articles.map((article) => article.id.value)).toEqual(["ART-0001", "ART-0002"]);
        expect(ArticlePersistenceMapper.fromEntitiesToModels([])).toEqual([]);
    });

    it("should fail with the domain exception when the stored data is not valid", () => {
        const error = thrownBy(() => ArticlePersistenceMapper.fromEntityToModel(EntityFixture.anArticleEntity({category: "toys"})));

        expect(error).toBeInstanceOf(InvalidArticleCategoryException);
    });
});
