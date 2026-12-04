import {UserRestMapper} from "../../../../../../src/infrastructure/entrypoint/rest/v1/mapper/user-rest.mapper";
import {UpdateUserRestRequest} from "../../../../../../src/infrastructure/entrypoint/rest/v1/dto/request/update-user-rest.request";
import {UserModel} from "../../../../../../src/domain/model/user.model";
import {UserId} from "../../../../../../src/domain/value-object/user-id";
import {UserName} from "../../../../../../src/domain/value-object/user-name";
import {UserEmail} from "../../../../../../src/domain/value-object/user-email";
import {UserPassword} from "../../../../../../src/domain/value-object/user-password";
import {UserRole} from "../../../../../../src/domain/enum/user-role.enum";

describe("UserRestMapper", () => {

    const user = UserModel.create(
        new UserId("1"),
        new UserName("Ana"),
        new UserEmail("ana@x.co"),
        UserPassword.fromHash("$2b$12$secret-hash"),
        UserRole.MEMBER
    );

    it("convierte el modelo en respuesta sin incluir la contraseña", () => {
        const response = UserRestMapper.toResponse(user);

        expect(response).toEqual({id: "1", name: "Ana", email: "ana@x.co", role: "MEMBER", status: "PENDING"});
        expect(JSON.stringify(response)).not.toContain("secret-hash");
    });

    it("usa null como contraseña cuando la actualización no la incluye", () => {
        const request = Object.assign(new UpdateUserRestRequest(), {name: "Ana", email: "ana@x.co", role: "MEMBER", status: "ACTIVE"});

        const command = UserRestMapper.toUpdateCommand("1", request);

        expect(command.id).toBe("1");
        expect(command.password).toBeNull();
    });
});
