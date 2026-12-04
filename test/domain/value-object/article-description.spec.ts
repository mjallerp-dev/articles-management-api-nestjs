import {ArticleDescription} from "../../../src/domain/value-object/article-description";
import {InvalidArticleDescriptionException} from "../../../src/domain/exception/article-description.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleDescription", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new ArticleDescription("  Laptop 14 inches  ");

        expect(valueObject.value).toBe("Laptop 14 inches");
        expect(valueObject.toString()).toBe("Laptop 14 inches");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new ArticleDescription("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new ArticleDescription(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleDescription(value))).toBeInstanceOf(InvalidArticleDescriptionException);
        expect(() => new ArticleDescription(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new ArticleDescription(" ab "))).toBeInstanceOf(InvalidArticleDescriptionException);
        expect(() => new ArticleDescription(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new ArticleDescription("Laptop 14 inches").equals(new ArticleDescription(" Laptop 14 inches "))).toBe(true);
        expect(new ArticleDescription("Laptop 14 inches").equals(new ArticleDescription("Other value"))).toBe(false);
    });
});
