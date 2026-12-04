import {INestApplication} from "@nestjs/common";
import request from "supertest";
import {UserController} from "../../../../../../src/infrastructure/entrypoint/rest/v1/controller/user.controller";
import {CreateUserUseCase} from "../../../../../../src/application/port/in/create-user.use-case";
import {UpdateUserUseCase} from "../../../../../../src/application/port/in/update-user.use-case";
import {DeleteUserUseCase} from "../../../../../../src/application/port/in/delete-user.use-case";
import {GetUserByIdUseCase} from "../../../../../../src/application/port/in/get-user-by-id.use-case";
import {GetAllUsersUseCase} from "../../../../../../src/application/port/in/get-all-users.use-case";
import {UserAlreadyExistsException} from "../../../../../../src/domain/exception/user-already-exists.exception";
import {UserNotFoundException} from "../../../../../../src/domain/exception/user-not-found.exception";
import {UserRole} from "../../../../../../src/domain/enum/user-role.enum";
import {UserFixture} from "../../../../../fixtures/user.fixture";
import {WebAppFixture} from "../../../../../fixtures/web-app.fixture";

describe("UserController", () => {

    const URL = "/api/v1/users";
    const user = UserFixture.anActiveUser();
    const expectedResponse = {id: UserFixture.ID, name: UserFixture.NAME, email: UserFixture.EMAIL, role: "MEMBER", status: "ACTIVE"};
    const createBody = {id: UserFixture.ID, name: UserFixture.NAME, email: UserFixture.EMAIL, password: "Secret123", role: "MEMBER"};
    const updateBody = {name: UserFixture.NAME, email: UserFixture.EMAIL, role: "MEMBER", status: "ACTIVE"};

    const createUser = {execute: jest.fn()};
    const updateUser = {execute: jest.fn()};
    const deleteUser = {execute: jest.fn()};
    const getUserById = {execute: jest.fn()};
    const getAllUsers = {execute: jest.fn()};

    let app: INestApplication;
    let admin: string;
    let reviewer: string;
    let member: string;

    beforeAll(async () => {
        app = await WebAppFixture.start([UserController], [
            {provide: CreateUserUseCase, useValue: createUser},
            {provide: UpdateUserUseCase, useValue: updateUser},
            {provide: DeleteUserUseCase, useValue: deleteUser},
            {provide: GetUserByIdUseCase, useValue: getUserById},
            {provide: GetAllUsersUseCase, useValue: getAllUsers}
        ]);
        [admin, reviewer, member] = await Promise.all([UserRole.ADMIN, UserRole.REVIEWER, UserRole.MEMBER].map((role) => WebAppFixture.bearer(role)));
    });

    afterAll(async () => app.close());

    beforeEach(() => jest.resetAllMocks());

    describe("POST /api/v1/users (public registration)", () => {

        it("should create the user without a token and never return the password", async () => {
            createUser.execute.mockResolvedValue(UserFixture.aUser());

            const response = await request(app.getHttpServer()).post(URL).send(createBody);

            expect(response.status).toBe(201);
            expect(response.body).toEqual({...expectedResponse, status: "PENDING"});
            expect(JSON.stringify(response.body)).not.toContain("Secret123");
            expect(JSON.stringify(response.body)).not.toContain(UserFixture.PASSWORD_HASH);
            expect(createUser.execute).toHaveBeenCalledWith(createBody);
        });

        it("should answer 400 with the validation messages", async () => {
            const response = await request(app.getHttpServer()).post(URL).send({...createBody, email: "not-an-email", password: "short"});

            expect(response.status).toBe(400);
            expect(response.body.message).toContain("email must be a valid email address");
            expect(response.body.message).toContain("password must have at least 8 characters");
        });

        it("should answer 409 when the email already exists", async () => {
            createUser.execute.mockRejectedValue(UserAlreadyExistsException.becauseEmailAlreadyExists(UserFixture.EMAIL));

            await request(app.getHttpServer()).post(URL).send(createBody).expect(409);
        });
    });

    describe("GET /api/v1/users", () => {

        it.each(["admin", "reviewer"])("should list the users for %s", async (role) => {
            getAllUsers.execute.mockResolvedValue([user]);

            const response = await request(app.getHttpServer()).get(URL).set("Authorization", {admin, reviewer}[role] as string);

            expect(response.status).toBe(200);
            expect(response.body).toEqual([expectedResponse]);
        });

        it("should answer 403 to member", async () => {
            await request(app.getHttpServer()).get(URL).set("Authorization", member).expect(403);
            await request(app.getHttpServer()).get(`${URL}/${UserFixture.ID}`).set("Authorization", member).expect(403);
        });

        it("should answer 401 without a token", async () => {
            await request(app.getHttpServer()).get(URL).expect(401);
        });
    });

    describe("GET /api/v1/users/:id", () => {

        it("should return the user", async () => {
            getUserById.execute.mockResolvedValue(user);

            const response = await request(app.getHttpServer()).get(`${URL}/${UserFixture.ID}`).set("Authorization", reviewer);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(expectedResponse);
            expect(getUserById.execute).toHaveBeenCalledWith({id: UserFixture.ID});
        });

        it("should answer 404 when the user does not exist", async () => {
            getUserById.execute.mockRejectedValue(UserNotFoundException.becauseIdWasNotFound("user-9"));

            const response = await request(app.getHttpServer()).get(`${URL}/user-9`).set("Authorization", admin);

            expect(response.status).toBe(404);
            expect(response.body.message).toBe("The user with id 'user-9' was not found.");
        });
    });

    describe("PUT /api/v1/users/:id", () => {

        it("should update as ADMIN with a null password when none is sent", async () => {
            updateUser.execute.mockResolvedValue(user);

            const response = await request(app.getHttpServer()).put(`${URL}/${UserFixture.ID}`).set("Authorization", admin).send(updateBody);

            expect(response.status).toBe(200);
            expect(updateUser.execute).toHaveBeenCalledWith({...updateBody, id: UserFixture.ID, password: null});
        });

        it.each(["reviewer", "member"])("should answer 403 to %s", async (role) => {
            await request(app.getHttpServer()).put(`${URL}/${UserFixture.ID}`).set("Authorization", {reviewer, member}[role] as string)
                .send(updateBody).expect(403);
            expect(updateUser.execute).not.toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/users/:id", () => {

        it("should delete as ADMIN and answer 204", async () => {
            deleteUser.execute.mockResolvedValue(undefined);

            await request(app.getHttpServer()).delete(`${URL}/${UserFixture.ID}`).set("Authorization", admin).expect(204);
            expect(deleteUser.execute).toHaveBeenCalledWith({id: UserFixture.ID});
        });

        it.each(["reviewer", "member"])("should answer 403 to %s", async (role) => {
            await request(app.getHttpServer()).delete(`${URL}/${UserFixture.ID}`).set("Authorization", {reviewer, member}[role] as string).expect(403);
            expect(deleteUser.execute).not.toHaveBeenCalled();
        });
    });
});
