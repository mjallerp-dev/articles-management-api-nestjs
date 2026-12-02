import {CreateUserCommand} from "../dto/command/create-user.command";
import {UpdateUserCommand} from "../dto/command/update-user.command";
import {DeleteUserCommand} from "../dto/command/delete-user.command";
import {GetUserByIdQuery} from "../dto/query/get-user-by-id.query";
import {UserModel} from "../../../domain/model/user.model";
import {UserId} from "../../../domain/value-object/user-id";
import {UserName} from "../../../domain/value-object/user-name";
import {UserEmail} from "../../../domain/value-object/user-email";
import {UserPassword} from "../../../domain/value-object/user-password";
import {UserRole} from "../../../domain/enum/user-role.enum";
import {UserStatus} from "../../../domain/enum/user-status.enum";

export class UserApplicationMapper {

    private constructor() {}

    public static fromCreateCommandToModel(command: CreateUserCommand, password: UserPassword): UserModel {
        return UserModel.create(
            new UserId(command.id),
            new UserName(command.name),
            new UserEmail(command.email),
            password,
            UserRole.fromString(command.role)
        );
    }

    public static fromUpdateCommandToModel(command: UpdateUserCommand, password: UserPassword): UserModel {
        return new UserModel(
            new UserId(command.id),
            new UserName(command.name),
            new UserEmail(command.email),
            password,
            UserRole.fromString(command.role),
            UserStatus.fromString(command.status)
        );
    }

    public static fromGetUserByIdQueryToUserId(query: GetUserByIdQuery): UserId {
        return new UserId(query.id);
    }

    public static fromDeleteCommandToUserId(command: DeleteUserCommand): UserId {
        return new UserId(command.id);
    }

    public static hasNewPassword(command: UpdateUserCommand): boolean {
        return command.password != null && command.password.trim().length > 0;
    }
}
