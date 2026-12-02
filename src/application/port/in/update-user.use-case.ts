import {UserModel} from "../../../domain/model/user.model";
import {UpdateUserCommand} from "../../service/dto/command/update-user.command";

export abstract class UpdateUserUseCase {

    public abstract execute(command: UpdateUserCommand): Promise<UserModel>;
}
