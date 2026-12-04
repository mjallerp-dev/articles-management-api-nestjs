import {CreateUserRestRequest} from "../dto/request/create-user-rest.request";
import {UpdateUserRestRequest} from "../dto/request/update-user-rest.request";
import {UserRestResponse} from "../dto/response/user-rest.response";
import {CreateUserCommand} from "../../../../../application/service/dto/command/create-user.command";
import {UpdateUserCommand} from "../../../../../application/service/dto/command/update-user.command";
import {DeleteUserCommand} from "../../../../../application/service/dto/command/delete-user.command";
import {GetUserByIdQuery} from "../../../../../application/service/dto/query/get-user-by-id.query";
import {LoginCommand} from "../../../../../application/service/dto/command/login.command";
import {LoginRestRequest} from "../dto/request/login-rest.request";
import {UserModel} from "../../../../../domain/model/user.model";

export class UserRestMapper {

    private constructor() {}

    public static toCreateCommand(request: CreateUserRestRequest): CreateUserCommand {
        return new CreateUserCommand(request.id, request.name, request.email, request.password, request.role);
    }

    public static toUpdateCommand(id: string, request: UpdateUserRestRequest): UpdateUserCommand {
        return new UpdateUserCommand(id, request.name, request.email, request.password ?? null, request.role, request.status);
    }

    public static toGetByIdQuery(id: string): GetUserByIdQuery {
        return new GetUserByIdQuery(id);
    }

    public static toDeleteCommand(id: string): DeleteUserCommand {
        return new DeleteUserCommand(id);
    }

    public static toLoginCommand(request: LoginRestRequest): LoginCommand {
        return new LoginCommand(request.email, request.password);
    }

    public static toResponse(user: UserModel): UserRestResponse {
        return new UserRestResponse(user.id.value, user.name.value, user.email.value, user.role, user.status);
    }

    public static toResponseList(users: UserModel[]): UserRestResponse[] {
        return users.map((user) => UserRestMapper.toResponse(user));
    }
}
