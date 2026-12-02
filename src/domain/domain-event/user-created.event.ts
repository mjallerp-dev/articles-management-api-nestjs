import {UserModel} from "../model/user.model";
import {DomainEvent} from "./domain.event";

export class UserCreatedDomainEvent extends DomainEvent {

    private static readonly EVENT_NAME = "user.created";

    private readonly user: UserModel;

    public constructor(user: UserModel) {
        super(UserCreatedDomainEvent.EVENT_NAME);
        this.user = user;
    }

    public getUser(): UserModel {
        return this.user;
    }

    public payload(): Record<string, string> {
        return {
            id: this.user.id.value,
            name: this.user.name.value,
            email: this.user.email.value,
            role: this.user.role,
            status: this.user.status
        };
    }
}