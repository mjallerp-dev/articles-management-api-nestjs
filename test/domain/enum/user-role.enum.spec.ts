import {UserRole} from "../../../src/domain/enum/user-role.enum";
import {InvalidUserRoleException} from "../../../src/domain/exception/user-role.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserRole", () => {

    it.each(["ADMIN", "admin", "Admin"])("should resolve %j ignoring case", (value) => {
        expect(UserRole.fromString(value)).toBe(UserRole.ADMIN);
    });

    it("should resolve every value", () => {
        const values = Object.values(UserRole).filter((value) => typeof value === "string");

        expect(values).toHaveLength(3);
        for (const value of values) {
            expect(UserRole.fromString(value)).toBe(value);
        }
    });

    it.each(["OWNER", "", "fromString"])("should reject an unknown value (%j)", (value) => {
        expect(thrownBy(() => UserRole.fromString(value))).toBeInstanceOf(InvalidUserRoleException);
        expect(() => UserRole.fromString(value)).toThrow(`'${value}' is not valid.`);
    });

    it("should reject null", () => {
        expect(thrownBy(() => UserRole.fromString(null as unknown as string))).toBeInstanceOf(InvalidUserRoleException);
    });
});
