import {Injectable} from "@nestjs/common";
import {DeleteUserUseCase} from "../port/in/delete-user.use-case";
import {DeleteUserCommand} from "./dto/command/delete-user.command";
import {DeleteUserPort} from "../port/out/delete-user.port";
import {GetUserByIdPort} from "../port/out/get-user-by-id.port";
import {UserApplicationMapper} from "./mapper/user-application.mapper";
import {UserNotFoundException} from "../../domain/exception/user-not-found.exception";
import {UserId} from "../../domain/value-object/user-id";

@Injectable()
export class DeleteUserService implements DeleteUserUseCase {

    private readonly deleteUserPort: DeleteUserPort;
    private readonly getUserByIdPort: GetUserByIdPort;

    public constructor(deleteUserPort: DeleteUserPort, getUserByIdPort: GetUserByIdPort) {
        this.deleteUserPort = deleteUserPort;
        this.getUserByIdPort = getUserByIdPort;
    }

    public async execute(command: DeleteUserCommand): Promise<void> {
        const userId = UserApplicationMapper.fromDeleteCommandToUserId(command);
        await this.ensureUserExists(userId);
        await this.deleteUserPort.delete(userId);
    }

    private async ensureUserExists(userId: UserId): Promise<void> {
        const user = await this.getUserByIdPort.getById(userId);
        if (user === null) {
            throw UserNotFoundException.becauseIdWasNotFound(userId.value);
        }
    }
}
