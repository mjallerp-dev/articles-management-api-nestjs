import {Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put} from "@nestjs/common";
import {ApiTags} from "@nestjs/swagger";
import {CreateUserUseCase} from "../../../../../application/port/in/create-user.use-case";
import {UpdateUserUseCase} from "../../../../../application/port/in/update-user.use-case";
import {DeleteUserUseCase} from "../../../../../application/port/in/delete-user.use-case";
import {GetUserByIdUseCase} from "../../../../../application/port/in/get-user-by-id.use-case";
import {GetAllUsersUseCase} from "../../../../../application/port/in/get-all-users.use-case";
import {CreateUserRestRequest} from "../dto/request/create-user-rest.request";
import {UpdateUserRestRequest} from "../dto/request/update-user-rest.request";
import {UserRestResponse} from "../dto/response/user-rest.response";
import {UserRestMapper} from "../mapper/user-rest.mapper";
import {Public} from "../../../../security/decorator/public.decorator";
import {Roles} from "../../../../security/decorator/roles.decorator";
import {UserRole} from "../../../../../domain/enum/user-role.enum";
import {UserControllerDocs} from "./docs/user-controller.docs";

@ApiTags(UserControllerDocs.TAG)
@Controller("api/v1/users")
export class UserController {

    public constructor(
        private readonly createUserUseCase: CreateUserUseCase,
        private readonly updateUserUseCase: UpdateUserUseCase,
        private readonly deleteUserUseCase: DeleteUserUseCase,
        private readonly getUserByIdUseCase: GetUserByIdUseCase,
        private readonly getAllUsersUseCase: GetAllUsersUseCase
    ) {}

    @UserControllerDocs.create()
    @Public()
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() request: CreateUserRestRequest): Promise<UserRestResponse> {
        const command = UserRestMapper.toCreateCommand(request);
        const user = await this.createUserUseCase.execute(command);
        return UserRestMapper.toResponse(user);
    }

    @UserControllerDocs.getAll()
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Get()
    public async getAll(): Promise<UserRestResponse[]> {
        const users = await this.getAllUsersUseCase.execute();
        return UserRestMapper.toResponseList(users);
    }

    @UserControllerDocs.getById()
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Get(":id")
    public async getById(@Param("id") id: string): Promise<UserRestResponse> {
        const query = UserRestMapper.toGetByIdQuery(id);
        const user = await this.getUserByIdUseCase.execute(query);
        return UserRestMapper.toResponse(user);
    }

    @UserControllerDocs.update()
    @Roles(UserRole.ADMIN)
    @Put(":id")
    public async update(@Param("id") id: string, @Body() request: UpdateUserRestRequest): Promise<UserRestResponse> {
        const command = UserRestMapper.toUpdateCommand(id, request);
        const user = await this.updateUserUseCase.execute(command);
        return UserRestMapper.toResponse(user);
    }

    @UserControllerDocs.delete()
    @Roles(UserRole.ADMIN)
    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    public async delete(@Param("id") id: string): Promise<void> {
        const command = UserRestMapper.toDeleteCommand(id);
        await this.deleteUserUseCase.execute(command);
    }
}
