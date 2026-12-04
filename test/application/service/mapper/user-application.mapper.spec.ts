import {UserApplicationMapper} from "../../../../src/application/service/mapper/user-application.mapper";
import {CreateUserCommand} from "../../../../src/application/service/dto/command/create-user.command";
import {UpdateUserCommand} from "../../../../src/application/service/dto/command/update-user.command";
import {DeleteUserCommand} from "../../../../src/application/service/dto/command/delete-user.command";
import {GetUserByIdQuery} from "../../../../src/application/service/dto/query/get-user-by-id.query";
import {UserPassword} from "../../../../src/domain/value-object/user-password";
import {UserRole} from "../../../../src/domain/enum/user-role.enum";
import {UserStatus} from "../../../../src/domain/enum/user-status.enum";

describe("UserApplicationMapper", () => {

    const password = UserPassword.fromHash("$2a$12$hash");

    it("should build a PENDING user from the create command", () => {
        const command = new CreateUserCommand("user-1", "Ana Torres", "ANA@example.com", "Secret123", "admin");

        const user = UserApplicationMapper.fromCreateCommandToModel(command, password);

        expect(user.id.value).toBe("user-1");
        expect(user.email.value).toBe("ana@example.com");
        expect(user.password).toBe(password);
        expect(user.role).toBe(UserRole.ADMIN);
        expect(user.status).toBe(UserStatus.PENDING);
    });

    it("should build a user with the given status from the update command", () => {
        const command = new UpdateUserCommand("user-1", "Ana Torres", "ana@example.com", null, "REVIEWER", "blocked");

        const user = UserApplicationMapper.fromUpdateCommandToModel(command, password);

        expect(user.role).toBe(UserRole.REVIEWER);
        expect(user.status).toBe(UserStatus.BLOCKED);
        expect(user.password).toBe(password);
    });

    it("should build the id from the query and the delete command", () => {
        expect(UserApplicationMapper.fromGetUserByIdQueryToUserId(new GetUserByIdQuery("user-1")).value).toBe("user-1");
        expect(UserApplicationMapper.fromDeleteCommandToUserId(new DeleteUserCommand("user-2")).value).toBe("user-2");
    });

    it.each([
        [null, false],
        ["", false],
        ["   ", false],
        ["NewSecret1", true]
    ])("should tell whether %j is a new password (%p)", (newPassword, expected) => {
        const command = new UpdateUserCommand("user-1", "Ana Torres", "ana@example.com", newPassword, "MEMBER", "ACTIVE");

        expect(UserApplicationMapper.hasNewPassword(command)).toBe(expected);
    });
});
