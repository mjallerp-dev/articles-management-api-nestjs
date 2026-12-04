import {INestApplication} from "@nestjs/common";
import request from "supertest";
import {ArticleController} from "../../../../../../src/infrastructure/entrypoint/rest/v1/controller/article.controller";
import {CreateArticleUseCase} from "../../../../../../src/application/port/in/create-article.use-case";
import {UpdateArticleUseCase} from "../../../../../../src/application/port/in/update-article.use-case";
import {DeleteArticleUseCase} from "../../../../../../src/application/port/in/delete-article.use-case";
import {GetArticleByIdUseCase} from "../../../../../../src/application/port/in/get-article-by-id.use-case";
import {GetAllArticlesUseCase} from "../../../../../../src/application/port/in/get-all-articles.use-case";
import {ArticleNotFoundException} from "../../../../../../src/domain/exception/article-not-found.exception";
import {ArticleAlreadyExistsException} from "../../../../../../src/domain/exception/article-already-exists.exception";
import {InvalidArticleCategoryException} from "../../../../../../src/domain/exception/article-category.exception";
import {UserRole} from "../../../../../../src/domain/enum/user-role.enum";
import {ArticleFixture} from "../../../../../fixtures/article.fixture";
import {WebAppFixture} from "../../../../../fixtures/web-app.fixture";

describe("ArticleController", () => {

    const URL = "/api/v1/articles";
    const article = ArticleFixture.anArticle();
    const expectedResponse = {
        id: "ART-0001", description: "Laptop 14 inches", provider: "Tech Supplies", brand: "Lenovo", model: "IdeaPad 3",
        category: "electronica", store: "Main Store", quantity: 10, purchasePrice: 1500.5, salePrice: 1999.99, iva: 19
    };
    const body = {...expectedResponse};
    const {id: _id, ...updateBody} = body;

    const createArticle = {execute: jest.fn()};
    const updateArticle = {execute: jest.fn()};
    const deleteArticle = {execute: jest.fn()};
    const getArticleById = {execute: jest.fn()};
    const getAllArticles = {execute: jest.fn()};

    let app: INestApplication;
    let admin: string;
    let reviewer: string;
    let member: string;

    beforeAll(async () => {
        app = await WebAppFixture.start([ArticleController], [
            {provide: CreateArticleUseCase, useValue: createArticle},
            {provide: UpdateArticleUseCase, useValue: updateArticle},
            {provide: DeleteArticleUseCase, useValue: deleteArticle},
            {provide: GetArticleByIdUseCase, useValue: getArticleById},
            {provide: GetAllArticlesUseCase, useValue: getAllArticles}
        ]);
        [admin, reviewer, member] = await Promise.all([UserRole.ADMIN, UserRole.REVIEWER, UserRole.MEMBER].map((role) => WebAppFixture.bearer(role)));
    });

    afterAll(async () => app.close());

    beforeEach(() => jest.resetAllMocks());

    describe("authentication", () => {

        it.each([
            ["get", URL],
            ["get", `${URL}/ART-0001`],
            ["post", URL],
            ["put", `${URL}/ART-0001`],
            ["delete", `${URL}/ART-0001`]
        ] as const)("should answer 401 to %s %s without a token", async (method, url) => {
            const response = await request(app.getHttpServer())[method](url);

            expect(response.status).toBe(401);
            expect(response.body).toEqual({status: 401, message: "Authentication is required or the token is invalid."});
        });

        it("should answer 401 to an invalid token", async () => {
            await request(app.getHttpServer()).get(URL).set("Authorization", "Bearer not-a-jwt").expect(401);
        });
    });

    describe("GET /api/v1/articles", () => {

        it.each(["admin", "reviewer", "member"])("should list the articles for %s", async (role) => {
            getAllArticles.execute.mockResolvedValue([article]);
            const token = {admin, reviewer, member}[role] as string;

            const response = await request(app.getHttpServer()).get(URL).set("Authorization", token);

            expect(response.status).toBe(200);
            expect(response.body).toEqual([expectedResponse]);
        });
    });

    describe("GET /api/v1/articles/:id", () => {

        it("should return the article", async () => {
            getArticleById.execute.mockResolvedValue(article);

            const response = await request(app.getHttpServer()).get(`${URL}/ART-0001`).set("Authorization", member);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(expectedResponse);
            expect(getArticleById.execute).toHaveBeenCalledWith({id: "ART-0001"});
        });

        it("should answer 404 when the article does not exist", async () => {
            getArticleById.execute.mockRejectedValue(ArticleNotFoundException.becauseIdWasNotFound("ART-9"));

            const response = await request(app.getHttpServer()).get(`${URL}/ART-9`).set("Authorization", reviewer);

            expect(response.status).toBe(404);
            expect(response.body).toEqual({status: 404, message: "The article with id 'ART-9' was not found."});
        });
    });

    describe("POST /api/v1/articles", () => {

        it("should create the article as ADMIN and answer 201", async () => {
            createArticle.execute.mockResolvedValue(article);

            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin).send({...body, extra: "ignored"});

            expect(response.status).toBe(201);
            expect(response.body).toEqual(expectedResponse);
            expect(createArticle.execute).toHaveBeenCalledWith(body);
        });

        it.each(["reviewer", "member"])("should answer 403 to %s", async (role) => {
            const token = {reviewer, member}[role] as string;

            const response = await request(app.getHttpServer()).post(URL).set("Authorization", token).send(body);

            expect(response.status).toBe(403);
            expect(createArticle.execute).not.toHaveBeenCalled();
        });

        it("should answer 400 with the validation messages", async () => {
            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin)
                .send({...body, brand: "X", quantity: 2.5, salePrice: 0, iva: 120});

            expect(response.status).toBe(400);
            expect(response.body.message).toContain("brand must have at least 3 characters");
            expect(response.body.message).toContain("quantity must be a whole number");
            expect(response.body.message).toContain("salePrice must be greater than zero");
            expect(response.body.message).toContain("iva must be less than or equal to one hundred");
            expect(createArticle.execute).not.toHaveBeenCalled();
        });

        it("should answer 400 when the body is not valid JSON", async () => {
            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin)
                .set("Content-Type", "application/json").send("{bad json");

            expect(response.status).toBe(400);
            expect(response.body).toEqual({status: 400, message: "The request body is not valid JSON."});
        });

        it("should answer 400 when the domain rejects a value", async () => {
            createArticle.execute.mockRejectedValue(InvalidArticleCategoryException.becauseValueIsInvalid("toys"));

            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin).send({...body, category: "toys"});

            expect(response.status).toBe(400);
            expect(response.body.message).toBe("The article category 'toys' is not valid.");
        });

        it("should answer 409 when the id already exists", async () => {
            createArticle.execute.mockRejectedValue(ArticleAlreadyExistsException.becauseIdAlreadyExists("ART-0001"));

            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin).send(body);

            expect(response.status).toBe(409);
            expect(response.body.message).toBe("An article with id 'ART-0001' already exists.");
        });

        it("should answer 500 with a generic message on an unexpected error", async () => {
            createArticle.execute.mockRejectedValue(new Error("secret internal detail"));

            const response = await request(app.getHttpServer()).post(URL).set("Authorization", admin).send(body);

            expect(response.status).toBe(500);
            expect(response.body).toEqual({status: 500, message: "Internal server error."});
        });
    });

    describe("PUT /api/v1/articles/:id", () => {

        it("should update the article as ADMIN, taking the id from the URL", async () => {
            updateArticle.execute.mockResolvedValue(article);

            const response = await request(app.getHttpServer()).put(`${URL}/ART-0001`).set("Authorization", admin).send({...updateBody, id: "OTHER"});

            expect(response.status).toBe(200);
            expect(response.body).toEqual(expectedResponse);
            expect(updateArticle.execute).toHaveBeenCalledWith({...updateBody, id: "ART-0001"});
        });

        it.each(["reviewer", "member"])("should answer 403 to %s", async (role) => {
            const token = {reviewer, member}[role] as string;

            await request(app.getHttpServer()).put(`${URL}/ART-0001`).set("Authorization", token).send(updateBody).expect(403);
            expect(updateArticle.execute).not.toHaveBeenCalled();
        });

        it("should answer 404 when the article does not exist", async () => {
            updateArticle.execute.mockRejectedValue(ArticleNotFoundException.becauseIdWasNotFound("ART-9"));

            await request(app.getHttpServer()).put(`${URL}/ART-9`).set("Authorization", admin).send(updateBody).expect(404);
        });
    });

    describe("DELETE /api/v1/articles/:id", () => {

        it("should delete the article as ADMIN and answer 204 without body", async () => {
            deleteArticle.execute.mockResolvedValue(undefined);

            const response = await request(app.getHttpServer()).delete(`${URL}/ART-0001`).set("Authorization", admin);

            expect(response.status).toBe(204);
            expect(response.text).toBe("");
            expect(deleteArticle.execute).toHaveBeenCalledWith({id: "ART-0001"});
        });

        it.each(["reviewer", "member"])("should answer 403 to %s", async (role) => {
            const token = {reviewer, member}[role] as string;

            await request(app.getHttpServer()).delete(`${URL}/ART-0001`).set("Authorization", token).expect(403);
            expect(deleteArticle.execute).not.toHaveBeenCalled();
        });

        it("should answer 404 when the article does not exist", async () => {
            deleteArticle.execute.mockRejectedValue(ArticleNotFoundException.becauseIdWasNotFound("ART-9"));

            await request(app.getHttpServer()).delete(`${URL}/ART-9`).set("Authorization", admin).expect(404);
        });
    });
});
