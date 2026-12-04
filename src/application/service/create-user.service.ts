import {Injectable} from "@nestjs/common";
import {CreateUserUseCase} from "../port/in/create-user.use-case";
import {CreateUserCommand} from "./dto/command/create-user.command";
import {SaveUserPort} from "../port/out/save-user.port";
import {GetUserByEmailPort} from "../port/out/get-user-by-email.port";
import {PasswordHasherPort} from "../port/out/password-hasher.port";
import {UserApplicationMapper} from "./mapper/user-application.mapper";
import {EmailNotificationService} from "./email-notification.service";
import {UserAlreadyExistsException} from "../../domain/exception/user-already-exists.exception";
import {UserModel} from "../../domain/model/user.model";
import {UserEmail} from "../../domain/value-object/user-email";
import {UserPassword} from "../../domain/value-object/user-password";

@Injectable()
export class CreateUserService implements CreateUserUseCase {

    private readonly saveUserPort: SaveUserPort;
    private readonly getUserByEmailPort: GetUserByEmailPort;
    private readonly passwordHasherPort: PasswordHasherPort;
    private readonly emailNotificationService: EmailNotificationService;

    public constructor(
        saveUserPort: SaveUserPort,
        getUserByEmailPort: GetUserByEmailPort,
        passwordHasherPort: PasswordHasherPort,
        emailNotificationService: EmailNotificationService
    ) {
        this.saveUserPort = saveUserPort;
        this.getUserByEmailPort = getUserByEmailPort;
        this.passwordHasherPort = passwordHasherPort;
        this.emailNotificationService = emailNotificationService;
    }

    public async execute(command: CreateUserCommand): Promise<UserModel> {
        const email = new UserEmail(command.email);
        await this.ensureEmailIsNotTaken(email);

        const plainPassword = UserPassword.validatePlainText(command.password);
        const password = UserPassword.fromHash(await this.passwordHasherPort.hash(plainPassword));

        const userToSave = UserApplicationMapper.fromCreateCommandToModel(command, password);
        const savedUser = await this.saveUserPort.save(userToSave);

        void this.emailNotificationService.notifyUserCreated(savedUser, plainPassword);

        return savedUser;
    }

    private async ensureEmailIsNotTaken(email: UserEmail): Promise<void> {
        const existingUser = await this.getUserByEmailPort.getByEmail(email);
        if (existingUser !== null) {
            throw UserAlreadyExistsException.becauseEmailAlreadyExists(email.value);
        }
    }
}
