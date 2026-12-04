import {UserId} from "../value-object/user-id";
import {DomainEvent} from "./domain.event";

export class UserDeletedDomainEvent extends DomainEvent {

    private static readonly EVENT_NAME = "user.deleted";

    private readonly userId: UserId;

    public constructor(userId: UserId) {
        super(UserDeletedDomainEvent.EVENT_NAME);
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
