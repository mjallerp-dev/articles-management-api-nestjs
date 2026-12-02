import {UserModel} from "../../../domain/model/user.model";
import {LoginCommand} from "../../service/dto/command/login.command";

export abstract class LoginUseCase {

    public abstract execute(command: LoginCommand): Promise<UserModel>;
}
