import {ArticleApplicationMapper} from "../../../../src/application/service/mapper/article-application.mapper";
import {CreateArticleCommand} from "../../../../src/application/service/dto/command/create-article.command";
import {UpdateArticleCommand} from "../../../../src/application/service/dto/command/update-article.command";
import {DeleteArticleCommand} from "../../../../src/application/service/dto/command/delete-article.command";
import {GetArticleByIdQuery} from "../../../../src/application/service/dto/query/get-article-by-id.query";
import {ArticleCategory} from "../../../../src/domain/enum/article-category.enum";
import {InvalidArticleCategoryException} from "../../../../src/domain/exception/article-category.exception";
import {InvalidArticleQuantityException} from "../../../../src/domain/exception/article-quantity.exception";
import {thrownBy} from "../../../fixtures/error.fixture";

describe("ArticleApplicationMapper", () => {

    const values = [" ART-1 ", "Laptop 14 inches", "Tech Supplies", "Lenovo", "IdeaPad 3", "ELECTRONICA", "Main Store", 5, 10.005, 20, 19] as const;

    it("should build a model from the create command", () => {
        const article = ArticleApplicationMapper.fromCreateCommandToModel(new CreateArticleCommand(...values));

        expect(article.id.value).toBe("ART-1");
        expect(article.category).toBe(ArticleCategory.ELECTRONICA);
        expect(article.quantity.value).toBe(5);
        expect(article.purchasePrice.value).toBe(10.01);
        expect(article.salePrice.value).toBe(20);
        expect(article.iva.value).toBe(19);
    });

    it("should build a model from the update command", () => {
        const article = ArticleApplicationMapper.fromUpdateCommandToModel(new UpdateArticleCommand(...values));

        expect(article.id.value).toBe("ART-1");
        expect(article.description.value).toBe("Laptop 14 inches");
        expect(article.store.value).toBe("Main Store");
    });

    it("should fail with the domain exception when a value is invalid", () => {
        const invalidCategory = new CreateArticleCommand("ART-1", "Laptop", "Tech", "Lenovo", "IdeaPad", "toys", "Main", 1, 1, 1, 1);
        const invalidQuantity = new UpdateArticleCommand("ART-1", "Laptop", "Tech", "Lenovo", "IdeaPad", "ropa", "Main", 1.5, 1, 1, 1);

        expect(thrownBy(() => ArticleApplicationMapper.fromCreateCommandToModel(invalidCategory))).toBeInstanceOf(InvalidArticleCategoryException);
        expect(thrownBy(() => ArticleApplicationMapper.fromUpdateCommandToModel(invalidQuantity))).toBeInstanceOf(InvalidArticleQuantityException);
    });

    it("should build the id from the query and the delete command", () => {
        expect(ArticleApplicationMapper.fromGetArticleByIdQueryToArticleId(new GetArticleByIdQuery(" ART-1 ")).value).toBe("ART-1");
        expect(ArticleApplicationMapper.fromDeleteCommandToArticleId(new DeleteArticleCommand("ART-2")).value).toBe("ART-2");
    });
});
