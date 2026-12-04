import {Injectable} from "@nestjs/common";
import {UpdateUserUseCase} from "../port/in/update-user.use-case";
import {UpdateUserCommand} from "./dto/command/update-user.command";
import {UpdateUserPort} from "../port/out/update-user.port";
import {GetUserByIdPort} from "../port/out/get-user-by-id.port";
import {GetUserByEmailPort} from "../port/out/get-user-by-email.port";
import {PasswordHasherPort} from "../port/out/password-hasher.port";
import {UserApplicationMapper} from "./mapper/user-application.mapper";
import {EmailNotificationService} from "./email-notification.service";
import {UserAlreadyExistsException} from "../../domain/exception/user-already-exists.exception";
import {UserNotFoundException} from "../../domain/exception/user-not-found.exception";
import {UserModel} from "../../domain/model/user.model";
import {UserId} from "../../domain/value-object/user-id";
import {UserEmail} from "../../domain/value-object/user-email";
import {UserPassword} from "../../domain/value-object/user-password";

@Injectable()
export class UpdateUserService implements UpdateUserUseCase {

    private readonly updateUserPort: UpdateUserPort;
    private readonly getUserByIdPort: GetUserByIdPort;
    private readonly getUserByEmailPort: GetUserByEmailPort;
    private readonly passwordHasherPort: PasswordHasherPort;
    private readonly emailNotificationService: EmailNotificationService;

    public constructor(
        updateUserPort: UpdateUserPort,
        getUserByIdPort: GetUserByIdPort,
        getUserByEmailPort: GetUserByEmailPort,
        passwordHasherPort: PasswordHasherPort,
        emailNotificationService: EmailNotificationService
    ) {
        this.updateUserPort = updateUserPort;
        this.getUserByIdPort = getUserByIdPort;
        this.getUserByEmailPort = getUserByEmailPort;
        this.passwordHasherPort = passwordHasherPort;
        this.emailNotificationService = emailNotificationService;
    }

    public async execute(command: UpdateUserCommand): Promise<UserModel> {
        const userId = new UserId(command.id);
        const currentUser = await this.findExistingUserOrFail(userId);

        const newEmail = new UserEmail(command.email);
        await this.ensureEmailIsNotTakenByAnotherUser(newEmail, userId);

        const password = await this.resolvePassword(command, currentUser.password);

        const userToUpdate = UserApplicationMapper.fromUpdateCommandToModel(command, password);
        const updatedUser = await this.updateUserPort.update(userToUpdate);

        void this.emailNotificationService.notifyUserUpdated(updatedUser);

        return updatedUser;
    }

    private async findExistingUserOrFail(userId: UserId): Promise<UserModel> {
        const user = await this.getUserByIdPort.getById(userId);
        if (user === null) {
            throw UserNotFoundException.becauseIdWasNotFound(userId.value);
        }
        return user;
    }

    private async ensureEmailIsNotTakenByAnotherUser(newEmail: UserEmail, ownerId: UserId): Promise<void> {
        const userWithEmail = await this.getUserByEmailPort.getByEmail(newEmail);
        if (userWithEmail !== null && !userWithEmail.id.equals(ownerId)) {
            throw UserAlreadyExistsException.becauseEmailAlreadyExists(newEmail.value);
        }
    }

    private async resolvePassword(command: UpdateUserCommand, currentPassword: UserPassword): Promise<UserPassword> {
        if (!UserApplicationMapper.hasNewPassword(command)) {
            return currentPassword;
        }
        const plainPassword = UserPassword.validatePlainText(command.password as string);
        return UserPassword.fromHash(await this.passwordHasherPort.hash(plainPassword));
    }
}
