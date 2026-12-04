import {Injectable} from "@nestjs/common";
import {LoginUseCase} from "../port/in/login.use-case";
import {LoginCommand} from "./dto/command/login.command";
import {GetUserByEmailPort} from "../port/out/get-user-by-email.port";
import {PasswordHasherPort} from "../port/out/password-hasher.port";
import {InvalidCredentialsException} from "../../domain/exception/invalid-credentials.exception";
import {UserModel} from "../../domain/model/user.model";
import {UserEmail} from "../../domain/value-object/user-email";
import {UserStatus} from "../../domain/enum/user-status.enum";

@Injectable()
export class LoginService implements LoginUseCase {

    private readonly getUserByEmailPort: GetUserByEmailPort;
    private readonly passwordHasherPort: PasswordHasherPort;

    public constructor(getUserByEmailPort: GetUserByEmailPort, passwordHasherPort: PasswordHasherPort) {
        this.getUserByEmailPort = getUserByEmailPort;
        this.passwordHasherPort = passwordHasherPort;
    }

    public async execute(command: LoginCommand): Promise<UserModel> {
        const email = new UserEmail(command.email);
        const user = await this.findUserOrFailWithInvalidCredentials(email);
        await this.verifyPasswordOrFail(command.password, user);
        LoginService.ensureUserIsActiveOrFail(user);
        return user;
    }

    private async findUserOrFailWithInvalidCredentials(email: UserEmail): Promise<UserModel> {
        const user = await this.getUserByEmailPort.getByEmail(email);
        if (user === null) {
            throw InvalidCredentialsException.becauseCredentialsAreInvalid();
        }
        return user;
    }

    private async verifyPasswordOrFail(plainPassword: string, user: UserModel): Promise<void> {
        const normalizedPassword = (plainPassword ?? "").trim();
        const matches = await this.passwordHasherPort.matches(normalizedPassword, user.password.value);
        if (!matches) {
            throw InvalidCredentialsException.becauseCredentialsAreInvalid();
        }
    }

    private static ensureUserIsActiveOrFail(user: UserModel): void {
        if (user.status !== UserStatus.ACTIVE) {
            throw InvalidCredentialsException.becauseUserIsNotActive();
        }
    }
}
