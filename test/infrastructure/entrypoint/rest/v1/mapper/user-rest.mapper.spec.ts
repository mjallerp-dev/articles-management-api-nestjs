import {plainToInstance} from "class-transformer";
import {UserRestMapper} from "../../../../../../src/infrastructure/entrypoint/rest/v1/mapper/user-rest.mapper";
import {CreateUserRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/create-user-rest.request";
import {UpdateUserRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/update-user-rest.request";
import {LoginRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/login-rest.request";
import {UserFixture} from "../../../../../fixtures/user.fixture";

describe("UserRestMapper", () => {

    it("should map the model to the response without the password", () => {
        const response = UserRestMapper.toResponse(UserFixture.aUser());

        expect(response).toEqual({id: UserFixture.ID, name: UserFixture.NAME, email: UserFixture.EMAIL, role: "MEMBER", status: "PENDING"});
        expect(JSON.stringify(response)).not.toContain(UserFixture.PASSWORD_HASH);
        expect(UserRestMapper.toResponseList([UserFixture.aUser()])).toHaveLength(1);
    });

    it("should map the create request to the command", () => {
        const body = {id: "user-1", name: "Ana Torres", email: "ana@example.com", password: "Secret123", role: "MEMBER"};

        expect(UserRestMapper.toCreateCommand(plainToInstance(CreateUserRestRequest, body))).toEqual(body);
    });

    it.each([
        [undefined, null],
        [null, null],
        ["NewSecret1", "NewSecret1"]
    ])("should map the update password %j to %j", (password, expected) => {
        const request = plainToInstance(UpdateUserRestRequest, {name: "Ana Torres", email: "ana@example.com", password, role: "MEMBER", status: "ACTIVE"});

        const command = UserRestMapper.toUpdateCommand("user-1", request);

        expect(command.id).toBe("user-1");
        expect(command.password).toBe(expected);
    });

    it("should map the id, the delete command and the login", () => {
        expect(UserRestMapper.toGetByIdQuery("user-1")).toEqual({id: "user-1"});
        expect(UserRestMapper.toDeleteCommand("user-1")).toEqual({id: "user-1"});
        expect(UserRestMapper.toLoginCommand(plainToInstance(LoginRestRequest, {email: "ana@example.com", password: "Secret123"})))
            .toEqual({email: "ana@example.com", password: "Secret123"});
    });
});
