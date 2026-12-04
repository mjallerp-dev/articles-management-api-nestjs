import {INestApplication} from "@nestjs/common";
import {JwtService} from "@nestjs/jwt";
import request from "supertest";
import {AuthController} from "../../../../../../src/infrastructure/entrypoint/rest/v1/controller/auth.controller";
import {LoginUseCase} from "../../../../../../src/application/port/in/login.use-case";
import {InvalidCredentialsException} from "../../../../../../src/domain/exception/invalid-credentials.exception";
import {UserRole} from "../../../../../../src/domain/enum/user-role.enum";
import {UserFixture} from "../../../../../fixtures/user.fixture";
import {WebAppFixture} from "../../../../../fixtures/web-app.fixture";

describe("AuthController", () => {

    const URL = "/api/v1/auth/login";
    const login = {execute: jest.fn()};

    let app: INestApplication;

    beforeAll(async () => {
        app = await WebAppFixture.start([AuthController], [{provide: LoginUseCase, useValue: login}]);
    });

    afterAll(async () => app.close());

    beforeEach(() => jest.resetAllMocks());

    it("should return a Bearer token with the user id and role, without a previous token", async () => {
        login.execute.mockResolvedValue(UserFixture.anActiveUser(UserRole.ADMIN));

        const response = await request(app.getHttpServer()).post(URL).send({email: UserFixture.EMAIL, password: "Secret123"});

        expect(response.status).toBe(200);
        expect(response.body).toEqual({accessToken: expect.any(String), tokenType: "Bearer", expiresIn: 900});
        expect(app.get(JwtService).decode(response.body.accessToken)).toMatchObject({sub: UserFixture.ID, role: "ADMIN"});
        expect(login.execute).toHaveBeenCalledWith({email: UserFixture.EMAIL, password: "Secret123"});
    });

    it("should answer 401 when the credentials are invalid", async () => {
        login.execute.mockRejectedValue(InvalidCredentialsException.becauseCredentialsAreInvalid());

        const response = await request(app.getHttpServer()).post(URL).send({email: UserFixture.EMAIL, password: "Wrong123"});

        expect(response.status).toBe(401);
        expect(response.body).toEqual({status: 401, message: "Invalid email or password."});
    });

    it("should answer 400 when the body is incomplete", async () => {
        const response = await request(app.getHttpServer()).post(URL).send({email: "bad"});

        expect(response.status).toBe(400);
        expect(response.body.message).toContain("email must be a valid email address");
        expect(response.body.message).toContain("password must not be blank");
        expect(login.execute).not.toHaveBeenCalled();
    });
});
