import {plainToInstance} from "class-transformer";
import {ArticleRestMapper} from "../../../../../../src/infrastructure/entrypoint/rest/v1/mapper/article-rest.mapper";
import {CreateArticleRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/create-article-rest.request";
import {UpdateArticleRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/update-article-rest.request";
import {ArticleFixture} from "../../../../../fixtures/article.fixture";

describe("ArticleRestMapper", () => {

    const values = {
        description: "Laptop 14 inches", provider: "Tech Supplies", brand: "Lenovo", model: "IdeaPad 3", category: "ELECTRONICA",
        store: "Main Store", quantity: 10, purchasePrice: 1500.5, salePrice: 1999.99, iva: 19
    };

    it("should map the create request to the command", () => {
        const command = ArticleRestMapper.toCreateCommand(plainToInstance(CreateArticleRestRequest, {id: "ART-1", ...values}));

        expect(command).toEqual({id: "ART-1", ...values});
    });

    it("should map the update request to the command with the id from the URL", () => {
        const command = ArticleRestMapper.toUpdateCommand("ART-2", plainToInstance(UpdateArticleRestRequest, values));

        expect(command).toEqual({id: "ART-2", ...values});
    });

    it("should map the id to the query and the delete command", () => {
        expect(ArticleRestMapper.toGetByIdQuery("ART-1")).toEqual({id: "ART-1"});
        expect(ArticleRestMapper.toDeleteCommand("ART-1")).toEqual({id: "ART-1"});
    });

    it("should map the model to the response with numbers and the category in lower case", () => {
        const response = ArticleRestMapper.toResponse(ArticleFixture.anArticle());

        expect(response).toEqual({
            id: "ART-0001", description: "Laptop 14 inches", provider: "Tech Supplies", brand: "Lenovo", model: "IdeaPad 3",
            category: "electronica", store: "Main Store", quantity: 10, purchasePrice: 1500.5, salePrice: 1999.99, iva: 19
        });
        expect(ArticleRestMapper.toResponseList([ArticleFixture.anArticle(), ArticleFixture.anArticle("ART-2")]).map((item) => item.id))
            .toEqual(["ART-0001", "ART-2"]);
    });
});
