import {UserModel} from "../../../domain/model/user.model";
import {UserId} from "../../../domain/value-object/user-id";

export abstract class GetUserByIdPort {

    public abstract getById(userId: UserId): Promise<UserModel | null>;
}
