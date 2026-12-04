import {UserStatus} from "../../../src/domain/enum/user-status.enum";
import {InvalidUserStatusException} from "../../../src/domain/exception/user-status.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserStatus", () => {

    it.each(["ACTIVE", "active", "Active"])("should resolve %j ignoring case", (value) => {
        expect(UserStatus.fromString(value)).toBe(UserStatus.ACTIVE);
    });

    it("should resolve every value", () => {
        const values = Object.values(UserStatus).filter((value) => typeof value === "string");

        expect(values).toHaveLength(4);
        for (const value of values) {
            expect(UserStatus.fromString(value)).toBe(value);
        }
    });

    it.each(["OWNER", "", "fromString"])("should reject an unknown value (%j)", (value) => {
        expect(thrownBy(() => UserStatus.fromString(value))).toBeInstanceOf(InvalidUserStatusException);
        expect(() => UserStatus.fromString(value)).toThrow(`'${value}' is not valid.`);
    });

    it("should reject null", () => {
        expect(thrownBy(() => UserStatus.fromString(null as unknown as string))).toBeInstanceOf(InvalidUserStatusException);
    });
});
