import {UserEmail} from "../../../src/domain/value-object/user-email";
import {InvalidUserEmailException} from "../../../src/domain/exception/user-email.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserEmail", () => {

    it("should trim and lower case the value", () => {
        const email = new UserEmail("  Ana.Torres@Example.COM ");

        expect(email.value).toBe("ana.torres@example.com");
        expect(email.toString()).toBe("ana.torres@example.com");
    });

    it("should reject null", () => {
        expect(() => new UserEmail(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new UserEmail(value))).toBeInstanceOf(InvalidUserEmailException);
        expect(() => new UserEmail(value)).toThrow("must not be empty");
    });

    it.each(["ana", "ana@", "ana@example", "@example.com", "ana@example.c", "ana torres@example.com"])(
        "should reject an invalid format (%j)",
        (value) => {
            expect(() => new UserEmail(value)).toThrow("format is invalid");
        }
    );

    it("should compare by normalized value", () => {
        expect(new UserEmail("ANA@example.com").equals(new UserEmail("ana@example.com"))).toBe(true);
        expect(new UserEmail("ana@example.com").equals(new UserEmail("bob@example.com"))).toBe(false);
    });
});
