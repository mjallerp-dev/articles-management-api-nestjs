import {DeleteUserCommand} from "../../service/dto/command/delete-user.command";

export abstract class DeleteUserUseCase {

    public abstract execute(command: DeleteUserCommand): Promise<void>;
}
