import {UserPassword} from "../../../src/domain/value-object/user-password";
import {InvalidUserPasswordException} from "../../../src/domain/exception/user-password.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserPassword", () => {

    describe("fromHash", () => {

        it("should keep the hash as it is", () => {
            expect(UserPassword.fromHash("$2a$12$hash").value).toBe("$2a$12$hash");
        });

        it("should reject null", () => {
            expect(() => UserPassword.fromHash(null as unknown as string)).toThrow(TypeError);
        });
    });

    describe("validatePlainText", () => {

        it("should return the trimmed password when it is valid", () => {
            expect(UserPassword.validatePlainText("  Secret123  ")).toBe("Secret123");
        });

        it("should accept exactly the minimum length", () => {
            expect(UserPassword.validatePlainText("12345678")).toBe("12345678");
        });

        it("should reject null", () => {
            expect(() => UserPassword.validatePlainText(null as unknown as string)).toThrow(TypeError);
        });

        it.each(["", "    "])("should reject an empty value (%j)", (value) => {
            expect(thrownBy(() => UserPassword.validatePlainText(value))).toBeInstanceOf(InvalidUserPasswordException);
            expect(() => UserPassword.validatePlainText(value)).toThrow("must not be empty");
        });

        it("should reject a value shorter than 8 characters", () => {
            expect(() => UserPassword.validatePlainText(" 1234567 ")).toThrow("at least 8 characters");
        });
    });

    it("should never expose the hash in toString", () => {
        const password = UserPassword.fromHash("$2a$12$hash");

        expect(password.toString()).toBe("********");
        expect(String(password)).not.toContain("hash");
    });

    it("should compare by hash", () => {
        expect(UserPassword.fromHash("a").equals(UserPassword.fromHash("a"))).toBe(true);
        expect(UserPassword.fromHash("a").equals(UserPassword.fromHash("b"))).toBe(false);
    });
});
