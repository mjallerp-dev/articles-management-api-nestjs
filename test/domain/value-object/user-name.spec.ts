import {UserName} from "../../../src/domain/value-object/user-name";
import {InvalidUserNameException} from "../../../src/domain/exception/user-name.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserName", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new UserName("  Ana Torres  ");

        expect(valueObject.value).toBe("Ana Torres");
        expect(valueObject.toString()).toBe("Ana Torres");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new UserName("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new UserName(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new UserName(value))).toBeInstanceOf(InvalidUserNameException);
        expect(() => new UserName(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new UserName(" ab "))).toBeInstanceOf(InvalidUserNameException);
        expect(() => new UserName(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new UserName("Ana Torres").equals(new UserName(" Ana Torres "))).toBe(true);
        expect(new UserName("Ana Torres").equals(new UserName("Other value"))).toBe(false);
    });
});
