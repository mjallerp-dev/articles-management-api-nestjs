import {UserModel} from "../../src/domain/model/user.model";
import {UserId} from "../../src/domain/value-object/user-id";
import {UserName} from "../../src/domain/value-object/user-name";
import {UserEmail} from "../../src/domain/value-object/user-email";
import {UserPassword} from "../../src/domain/value-object/user-password";
import {UserRole} from "../../src/domain/enum/user-role.enum";

export class UserFixture {

    public static readonly ID = "user-1";
    public static readonly NAME = "Ana Torres";
    public static readonly EMAIL = "ana@example.com";
    public static readonly PASSWORD_HASH = "$2a$12$fakeHashUsedOnlyInTests";
    public static readonly ROLE = UserRole.MEMBER;

    private constructor() {}

    public static aUser(role: UserRole = UserFixture.ROLE): UserModel {
        return UserModel.create(
            new UserId(UserFixture.ID),
            new UserName(UserFixture.NAME),
            new UserEmail(UserFixture.EMAIL),
            UserPassword.fromHash(UserFixture.PASSWORD_HASH),
            role
        );
    }

    public static anActiveUser(role: UserRole = UserFixture.ROLE): UserModel {
        return UserFixture.aUser(role).activate();
    }
}
