import {ArticleBrand} from "../../../src/domain/value-object/article-brand";
import {InvalidArticleBrandException} from "../../../src/domain/exception/article-brand.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleBrand", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new ArticleBrand("  Lenovo  ");

        expect(valueObject.value).toBe("Lenovo");
        expect(valueObject.toString()).toBe("Lenovo");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new ArticleBrand("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new ArticleBrand(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleBrand(value))).toBeInstanceOf(InvalidArticleBrandException);
        expect(() => new ArticleBrand(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new ArticleBrand(" ab "))).toBeInstanceOf(InvalidArticleBrandException);
        expect(() => new ArticleBrand(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new ArticleBrand("Lenovo").equals(new ArticleBrand(" Lenovo "))).toBe(true);
        expect(new ArticleBrand("Lenovo").equals(new ArticleBrand("Other value"))).toBe(false);
    });
});
