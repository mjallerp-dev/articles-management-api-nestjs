import {UserId} from "../../../domain/value-object/user-id";

export abstract class DeleteUserPort {

    public abstract delete(userId: UserId): Promise<void>;
}
