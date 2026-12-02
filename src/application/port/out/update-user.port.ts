import {UserModel} from "../../../domain/model/user.model";

export abstract class UpdateUserPort {

    public abstract update(user: UserModel): Promise<UserModel>;
}
