import {UserId} from "../../../src/domain/value-object/user-id";
import {InvalidUserIdException} from "../../../src/domain/exception/user-id.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("UserId", () => {

    it("should keep a valid value trimmed", () => {
        const id = new UserId("  user-1  ");

        expect(id.value).toBe("user-1");
        expect(id.toString()).toBe("user-1");
    });

    it("should reject null", () => {
        expect(() => new UserId(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new UserId(value))).toBeInstanceOf(InvalidUserIdException);
        expect(() => new UserId(value)).toThrow("must not be empty");
    });

    it("should compare by value", () => {
        expect(new UserId("user-1").equals(new UserId(" user-1 "))).toBe(true);
        expect(new UserId("user-1").equals(new UserId("other"))).toBe(false);
    });
});
