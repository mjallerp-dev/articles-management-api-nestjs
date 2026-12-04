import {UserFixture} from "../../fixtures/user.fixture";
import {UserStatus} from "../../../src/domain/enum/user-status.enum";
import {UserRole} from "../../../src/domain/enum/user-role.enum";

describe("UserModel", () => {

    it("should create a user with PENDING status", () => {
        const user = UserFixture.aUser(UserRole.ADMIN);

        expect(user.id.value).toBe(UserFixture.ID);
        expect(user.name.value).toBe(UserFixture.NAME);
        expect(user.email.value).toBe(UserFixture.EMAIL);
        expect(user.password.value).toBe(UserFixture.PASSWORD_HASH);
        expect(user.role).toBe(UserRole.ADMIN);
        expect(user.status).toBe(UserStatus.PENDING);
    });

    it("should return a new ACTIVE user without changing the original", () => {
        const user = UserFixture.aUser();

        const activeUser = user.activate();

        expect(activeUser.status).toBe(UserStatus.ACTIVE);
        expect(activeUser).not.toBe(user);
        expect(user.status).toBe(UserStatus.PENDING);
        expect(activeUser.email).toBe(user.email);
    });

    it("should return a new INACTIVE user without changing the original", () => {
        const user = UserFixture.anActiveUser();

        const inactiveUser = user.deactivate();

        expect(inactiveUser.status).toBe(UserStatus.INACTIVE);
        expect(user.status).toBe(UserStatus.ACTIVE);
    });
});
