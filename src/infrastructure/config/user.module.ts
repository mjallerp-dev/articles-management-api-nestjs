import {Module} from "@nestjs/common";
import {DatabaseModule} from "./database.module";
import {EmailModule} from "./email.module";
import {CreateUserUseCase} from "../../application/port/in/create-user.use-case";
import {UpdateUserUseCase} from "../../application/port/in/update-user.use-case";
import {DeleteUserUseCase} from "../../application/port/in/delete-user.use-case";
import {GetUserByIdUseCase} from "../../application/port/in/get-user-by-id.use-case";
import {GetAllUsersUseCase} from "../../application/port/in/get-all-users.use-case";
import {LoginUseCase} from "../../application/port/in/login.use-case";
import {SaveUserPort} from "../../application/port/out/save-user.port";
import {UpdateUserPort} from "../../application/port/out/update-user.port";
import {DeleteUserPort} from "../../application/port/out/delete-user.port";
import {GetUserByIdPort} from "../../application/port/out/get-user-by-id.port";
import {GetUserByEmailPort} from "../../application/port/out/get-user-by-email.port";
import {GetAllUsersPort} from "../../application/port/out/get-all-users.port";
import {PasswordHasherPort} from "../../application/port/out/password-hasher.port";
import {CreateUserService} from "../../application/service/create-user.service";
import {UpdateUserService} from "../../application/service/update-user.service";
import {DeleteUserService} from "../../application/service/delete-user.service";
import {GetUserByIdService} from "../../application/service/get-user-by-id.service";
import {GetAllUsersService} from "../../application/service/get-all-users.service";
import {LoginService} from "../../application/service/login.service";
import {EmailNotificationService} from "../../application/service/email-notification.service";
import {UserPostgreSqlRepository} from "../adapter/persistence/repository/user-postgresql.repository";
import {BcryptPasswordHasherAdapter} from "../adapter/security/bcrypt-password-hasher.adapter";
import {UserController} from "../entrypoint/rest/v1/controller/user.controller";
import {AuthController} from "../entrypoint/rest/v1/controller/auth.controller";
import {SecurityModule} from "./security.module";

@Module({
    imports: [DatabaseModule, EmailModule, SecurityModule],
    controllers: [UserController, AuthController],
    providers: [
        UserPostgreSqlRepository,
        {provide: SaveUserPort, useExisting: UserPostgreSqlRepository},
        {provide: UpdateUserPort, useExisting: UserPostgreSqlRepository},
        {provide: DeleteUserPort, useExisting: UserPostgreSqlRepository},
        {provide: GetUserByIdPort, useExisting: UserPostgreSqlRepository},
        {provide: GetUserByEmailPort, useExisting: UserPostgreSqlRepository},
        {provide: GetAllUsersPort, useExisting: UserPostgreSqlRepository},
        {provide: PasswordHasherPort, useClass: BcryptPasswordHasherAdapter},

        EmailNotificationService,

        {provide: CreateUserUseCase, useClass: CreateUserService},
        {provide: UpdateUserUseCase, useClass: UpdateUserService},
        {provide: DeleteUserUseCase, useClass: DeleteUserService},
        {provide: GetUserByIdUseCase, useClass: GetUserByIdService},
        {provide: GetAllUsersUseCase, useClass: GetAllUsersService},
        {provide: LoginUseCase, useClass: LoginService}
    ],
    exports: [CreateUserUseCase, UpdateUserUseCase, DeleteUserUseCase, GetUserByIdUseCase, GetAllUsersUseCase, LoginUseCase]
})
export class UserModule {}
