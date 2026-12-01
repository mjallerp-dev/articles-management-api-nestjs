import {UserRole} from "../enum/user-role.enum";
import {UserStatus} from "../enum/user-status.enum";
import {UserEmail} from "../value-object/user-email";
import {UserId} from "../value-object/user-id";
import {UserName} from "../value-object/user-name";
import {UserPassword} from "../value-object/user-password";

export class UserModel {

    public readonly id: UserId;
    public readonly name: UserName;
    public readonly email: UserEmail;
    public readonly password: UserPassword;
    public readonly role: UserRole;
    public readonly status: UserStatus;

    public constructor(
        id: UserId,
        name: UserName,
        email: UserEmail,
        password: UserPassword,
        role: UserRole,
        status: UserStatus
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.status = status;
    }

    public static create(
        id: UserId,
        name: UserName,
        email: UserEmail,
        password: UserPassword,
        role: UserRole
    ): UserModel {
        return new UserModel(id, name, email, password, role, UserStatus.PENDING);
    }

    public activate(): UserModel {
        return new UserModel(this.id, this.name, this.email, this.password, this.role, UserStatus.ACTIVE);
    }

    public deactivate(): UserModel {
        return new UserModel(this.id, this.name, this.email, this.password, this.role, UserStatus.INACTIVE);
    }
}
