import {UserModel} from "../../../domain/model/user.model";

export abstract class SaveUserPort {

    public abstract save(user: UserModel): Promise<UserModel>;
}
