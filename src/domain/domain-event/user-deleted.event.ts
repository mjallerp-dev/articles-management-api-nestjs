import {UserId} from "../value-object/user-id";
import {DomainEvent} from "./domain.event";

export class UserDeletedEvent extends DomainEvent {

    private static readonly EVENT_NAME = "user.deleted";

    private readonly userId: UserId;

    public constructor(userId: UserId) {
        super(UserDeletedEvent.EVENT_NAME);
        this.userId = userId;
    }

    public getUserId(): UserId {
        return this.userId;
    }

    public payload(): Record<string, string> {
        return {
            id: this.userId.value
        };
    }
}
