import {INestApplication, Type} from "@nestjs/common";
import {ConfigModule} from "@nestjs/config";
import {Test} from "@nestjs/testing";
import {Pool} from "pg";
import request from "supertest";
import {ArticleModule} from "../../../src/infrastructure/config/article.module";
import {UserModule} from "../../../src/infrastructure/config/user.module";
import {SecurityModule} from "../../../src/infrastructure/config/security.module";
import {OpenApiConfig} from "../../../src/infrastructure/config/openapi.config";
import {CreateArticleUseCase} from "../../../src/application/port/in/create-article.use-case";
import {UpdateArticleUseCase} from "../../../src/application/port/in/update-article.use-case";
import {DeleteArticleUseCase} from "../../../src/application/port/in/delete-article.use-case";
import {GetArticleByIdUseCase} from "../../../src/application/port/in/get-article-by-id.use-case";
import {GetAllArticlesUseCase} from "../../../src/application/port/in/get-all-articles.use-case";
import {CreateUserUseCase} from "../../../src/application/port/in/create-user.use-case";
import {UpdateUserUseCase} from "../../../src/application/port/in/update-user.use-case";
import {DeleteUserUseCase} from "../../../src/application/port/in/delete-user.use-case";
import {GetUserByIdUseCase} from "../../../src/application/port/in/get-user-by-id.use-case";
import {GetAllUsersUseCase} from "../../../src/application/port/in/get-all-users.use-case";
import {LoginUseCase} from "../../../src/application/port/in/login.use-case";
import {CreateArticleService} from "../../../src/application/service/create-article.service";
import {UpdateArticleService} from "../../../src/application/service/update-article.service";
import {DeleteArticleService} from "../../../src/application/service/delete-article.service";
import {GetArticleByIdService} from "../../../src/application/service/get-article-by-id.service";
import {GetAllArticlesService} from "../../../src/application/service/get-all-articles.service";
import {CreateUserService} from "../../../src/application/service/create-user.service";
import {UpdateUserService} from "../../../src/application/service/update-user.service";
import {DeleteUserService} from "../../../src/application/service/delete-user.service";
import {GetUserByIdService} from "../../../src/application/service/get-user-by-id.service";
import {GetAllUsersService} from "../../../src/application/service/get-all-users.service";
import {LoginService} from "../../../src/application/service/login.service";
import {SaveArticlePort} from "../../../src/application/port/out/save-article.port";
import {GetAllArticlesPort} from "../../../src/application/port/out/get-all-articles.port";
import {SaveUserPort} from "../../../src/application/port/out/save-user.port";
import {PasswordHasherPort} from "../../../src/application/port/out/password-hasher.port";
import {EmailSenderPort} from "../../../src/application/port/out/email-sender.port";
import {ArticlePostgreSqlRepository} from "../../../src/infrastructure/adapter/persistence/repository/article-postgresql.repository";
import {UserPostgreSqlRepository} from "../../../src/infrastructure/adapter/persistence/repository/user-postgresql.repository";
import {BcryptPasswordHasherAdapter} from "../../../src/infrastructure/adapter/security/bcrypt-password-hasher.adapter";
import {SmtpEmailSenderAdapter} from "../../../src/infrastructure/adapter/email/smtp/smtp-email-sender.adapter";

/**
 * Starts the real modules with a fake connection pool and test-only settings, like a Spring context test.
 * It checks that every port and use case is wired to the right class. It needs no database and no .env file.
 */
describe("Module wiring", () => {

    const fakePool = {query: jest.fn(), end: jest.fn().mockResolvedValue(undefined)};

    let app: INestApplication;

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [
                ConfigModule.forRoot({
                    isGlobal: true,
                    ignoreEnvFile: true,
                    load: [() => ({
                        JWT_SECRET: Buffer.alloc(32, 7).toString("base64"),
                        DB_HOST: "db.test",
                        DB_NAME: "test",
                        DB_USERNAME: "test",
                        EMAIL_PROVIDER: "smtp"
                    })]
                }),
                SecurityModule,
                UserModule,
                ArticleModule
            ]
        }).overrideProvider(Pool).useValue(fakePool).compile();
        app = moduleRef.createNestApplication({logger: false});
        OpenApiConfig.setup(app);
        await app.init();
    });

    afterAll(async () => app.close());

    it.each([
        [CreateArticleUseCase, CreateArticleService],
        [UpdateArticleUseCase, UpdateArticleService],
        [DeleteArticleUseCase, DeleteArticleService],
        [GetArticleByIdUseCase, GetArticleByIdService],
        [GetAllArticlesUseCase, GetAllArticlesService],
        [CreateUserUseCase, CreateUserService],
        [UpdateUserUseCase, UpdateUserService],
        [DeleteUserUseCase, DeleteUserService],
        [GetUserByIdUseCase, GetUserByIdService],
        [GetAllUsersUseCase, GetAllUsersService],
        [LoginUseCase, LoginService]
    ] as [Type, Type][])("should resolve %p with %p", (useCase, service) => {
        expect(app.get(useCase)).toBeInstanceOf(service);
    });

    it("should point every article port to the same PostgreSQL repository", () => {
        const repository = app.get(ArticlePostgreSqlRepository, {strict: false});

        expect(app.get(SaveArticlePort, {strict: false})).toBe(repository);
        expect(app.get(GetAllArticlesPort, {strict: false})).toBe(repository);
    });

    it("should wire the user adapters", () => {
        expect(app.get(SaveUserPort, {strict: false})).toBeInstanceOf(UserPostgreSqlRepository);
        expect(app.get(PasswordHasherPort, {strict: false})).toBeInstanceOf(BcryptPasswordHasherAdapter);
        expect(app.get(EmailSenderPort, {strict: false})).toBeInstanceOf(SmtpEmailSenderAdapter);
    });

    it("should publish the OpenAPI document with every route and the bearer scheme", async () => {
        const response = await request(app.getHttpServer()).get("/swagger-json");

        expect(response.status).toBe(200);
        expect(response.body.info).toMatchObject({title: "Articles Management API", version: "1.0.0"});
        expect(Object.keys(response.body.paths)).toEqual(expect.arrayContaining([
            "/api/v1/articles", "/api/v1/articles/{id}", "/api/v1/users", "/api/v1/users/{id}", "/api/v1/auth/login"
        ]));
        expect(response.body.components.securitySchemes.bearerAuth).toMatchObject({type: "http", scheme: "bearer", bearerFormat: "JWT"});
        expect(response.body.paths["/api/v1/articles"].post.security).toEqual([{bearerAuth: []}]);
    });

    it("should serve the Swagger UI", async () => {
        await request(app.getHttpServer()).get("/swagger").redirects(1).expect(200);
    });

    it("should protect the routes with the global guards", async () => {
        await request(app.getHttpServer()).get("/api/v1/articles").expect(401);
    });

    it("should close the pool on shutdown", async () => {
        await app.close();

        expect(fakePool.end).toHaveBeenCalled();
    });
});
