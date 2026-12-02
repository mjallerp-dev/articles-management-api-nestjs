import {UserModel} from "../../../domain/model/user.model";

export abstract class GetAllUsersUseCase {

    public abstract execute(): Promise<UserModel[]>;
}
