import {UserModel} from "../../../domain/model/user.model";
import {CreateUserCommand} from "../../service/dto/command/create-user.command";

export abstract class CreateUserUseCase {

    public abstract execute(command: CreateUserCommand): Promise<UserModel>;
}
