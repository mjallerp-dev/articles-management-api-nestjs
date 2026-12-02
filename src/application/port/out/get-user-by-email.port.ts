import {UserModel} from "../../../domain/model/user.model";
import {UserEmail} from "../../../domain/value-object/user-email";

export abstract class GetUserByEmailPort {

    public abstract getByEmail(email: UserEmail): Promise<UserModel | null>;
}
