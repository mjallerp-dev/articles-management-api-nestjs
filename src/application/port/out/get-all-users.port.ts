import {UserModel} from "../../../domain/model/user.model";

export abstract class GetAllUsersPort {

    public abstract getAll(): Promise<UserModel[]>;
}
