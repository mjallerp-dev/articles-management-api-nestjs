import {CreateArticleService} from "../../../src/application/service/create-article.service";
import {UpdateArticleService} from "../../../src/application/service/update-article.service";
import {DeleteArticleService} from "../../../src/application/service/delete-article.service";
import {GetArticleByIdService} from "../../../src/application/service/get-article-by-id.service";
import {GetAllArticlesService} from "../../../src/application/service/get-all-articles.service";
import {SaveArticlePort} from "../../../src/application/port/out/save-article.port";
import {UpdateArticlePort} from "../../../src/application/port/out/update-article.port";
import {DeleteArticlePort} from "../../../src/application/port/out/delete-article.port";
import {GetArticleByIdPort} from "../../../src/application/port/out/get-article-by-id.port";
import {GetAllArticlesPort} from "../../../src/application/port/out/get-all-articles.port";
import {CreateArticleCommand} from "../../../src/application/service/dto/command/create-article.command";
import {UpdateArticleCommand} from "../../../src/application/service/dto/command/update-article.command";
import {DeleteArticleCommand} from "../../../src/application/service/dto/command/delete-article.command";
import {GetArticleByIdQuery} from "../../../src/application/service/dto/query/get-article-by-id.query";
import {ArticleAlreadyExistsException} from "../../../src/domain/exception/article-already-exists.exception";
import {ArticleNotFoundException} from "../../../src/domain/exception/article-not-found.exception";
import {InvalidArticleIdException} from "../../../src/domain/exception/article-id.exception";
import {ArticleModel} from "../../../src/domain/model/article.model";
import {ArticleId} from "../../../src/domain/value-object/article-id";
import {ArticleFixture} from "../../fixtures/article.fixture";
import {asPort, PortMock} from "../../fixtures/port-mock.fixture";

describe("Article services", () => {

    const existingArticle = ArticleFixture.anArticle();
    const values = ["ART-0001", "Laptop 14 inches", "Tech Supplies", "Lenovo", "IdeaPad 3", "electronica", "Main Store", 10, 1500.5, 1999.99, 19] as const;

    let saveArticlePort: PortMock<SaveArticlePort>;
    let updateArticlePort: PortMock<UpdateArticlePort>;
    let deleteArticlePort: PortMock<DeleteArticlePort>;
    let getArticleByIdPort: PortMock<GetArticleByIdPort>;
    let getAllArticlesPort: PortMock<GetAllArticlesPort>;

    beforeEach(() => {
        saveArticlePort = {save: jest.fn(async (article: ArticleModel) => article)};
        updateArticlePort = {update: jest.fn(async (article: ArticleModel) => article)};
        deleteArticlePort = {delete: jest.fn().mockResolvedValue(undefined)};
        getArticleByIdPort = {getById: jest.fn()};
        getAllArticlesPort = {getAll: jest.fn()};
    });

    describe("CreateArticleService", () => {

        it("should save the article when the id is free", async () => {
            getArticleByIdPort.getById.mockResolvedValue(null);
            const service = new CreateArticleService(asPort(saveArticlePort), asPort(getArticleByIdPort));

            const result = await service.execute(new CreateArticleCommand(...values));

            expect(getArticleByIdPort.getById).toHaveBeenCalledWith(new ArticleId("ART-0001"));
            expect(saveArticlePort.save).toHaveBeenCalledTimes(1);
            expect(result).toEqual(existingArticle);
        });

        it("should fail with 'already exists' and not save when the id is taken", async () => {
            getArticleByIdPort.getById.mockResolvedValue(existingArticle);
            const service = new CreateArticleService(asPort(saveArticlePort), asPort(getArticleByIdPort));

            await expect(service.execute(new CreateArticleCommand(...values))).rejects.toBeInstanceOf(ArticleAlreadyExistsException);
            expect(saveArticlePort.save).not.toHaveBeenCalled();
        });

        it("should validate the data before going to the database", async () => {
            const service = new CreateArticleService(asPort(saveArticlePort), asPort(getArticleByIdPort));
            const command = new CreateArticleCommand(" ", "Laptop", "Tech", "Lenovo", "IdeaPad", "ropa", "Main", 1, 1, 1, 1);

            await expect(service.execute(command)).rejects.toBeInstanceOf(InvalidArticleIdException);
            expect(getArticleByIdPort.getById).not.toHaveBeenCalled();
        });
    });

    describe("UpdateArticleService", () => {

        it("should update the article when it exists", async () => {
            getArticleByIdPort.getById.mockResolvedValue(existingArticle);
            const service = new UpdateArticleService(asPort(updateArticlePort), asPort(getArticleByIdPort));

            const result = await service.execute(new UpdateArticleCommand(...values));

            expect(updateArticlePort.update).toHaveBeenCalledTimes(1);
            expect(result.id.value).toBe("ART-0001");
        });

        it("should fail with 'not found' and not update when the article does not exist", async () => {
            getArticleByIdPort.getById.mockResolvedValue(null);
            const service = new UpdateArticleService(asPort(updateArticlePort), asPort(getArticleByIdPort));

            await expect(service.execute(new UpdateArticleCommand(...values))).rejects.toBeInstanceOf(ArticleNotFoundException);
            expect(updateArticlePort.update).not.toHaveBeenCalled();
        });
    });

    describe("DeleteArticleService", () => {

        it("should delete the article when it exists", async () => {
            getArticleByIdPort.getById.mockResolvedValue(existingArticle);
            const service = new DeleteArticleService(asPort(deleteArticlePort), asPort(getArticleByIdPort));

            await service.execute(new DeleteArticleCommand("ART-0001"));

            expect(deleteArticlePort.delete).toHaveBeenCalledWith(new ArticleId("ART-0001"));
        });

        it("should fail with 'not found' and not delete when the article does not exist", async () => {
            getArticleByIdPort.getById.mockResolvedValue(null);
            const service = new DeleteArticleService(asPort(deleteArticlePort), asPort(getArticleByIdPort));

            await expect(service.execute(new DeleteArticleCommand("ART-9"))).rejects.toThrow("The article with id 'ART-9' was not found.");
            expect(deleteArticlePort.delete).not.toHaveBeenCalled();
        });
    });

    describe("GetArticleByIdService", () => {

        it("should return the article when it exists", async () => {
            getArticleByIdPort.getById.mockResolvedValue(existingArticle);
            const service = new GetArticleByIdService(asPort(getArticleByIdPort));

            await expect(service.execute(new GetArticleByIdQuery("ART-0001"))).resolves.toBe(existingArticle);
        });

        it("should fail with 'not found' when the article does not exist", async () => {
            getArticleByIdPort.getById.mockResolvedValue(null);
            const service = new GetArticleByIdService(asPort(getArticleByIdPort));

            await expect(service.execute(new GetArticleByIdQuery("ART-9"))).rejects.toBeInstanceOf(ArticleNotFoundException);
        });
    });

    describe("GetAllArticlesService", () => {

        it("should return every article from the port", async () => {
            getAllArticlesPort.getAll.mockResolvedValue([existingArticle]);
            const service = new GetAllArticlesService(asPort(getAllArticlesPort));

            await expect(service.execute()).resolves.toEqual([existingArticle]);
        });

        it("should return an empty list when there are no articles", async () => {
            getAllArticlesPort.getAll.mockResolvedValue([]);
            const service = new GetAllArticlesService(asPort(getAllArticlesPort));

            await expect(service.execute()).resolves.toEqual([]);
        });
    });
});
