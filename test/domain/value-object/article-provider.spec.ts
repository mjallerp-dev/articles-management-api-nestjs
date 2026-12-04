import {ArticleProvider} from "../../../src/domain/value-object/article-provider";
import {InvalidArticleProviderException} from "../../../src/domain/exception/article-provider.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleProvider", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new ArticleProvider("  Tech Supplies  ");

        expect(valueObject.value).toBe("Tech Supplies");
        expect(valueObject.toString()).toBe("Tech Supplies");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new ArticleProvider("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new ArticleProvider(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleProvider(value))).toBeInstanceOf(InvalidArticleProviderException);
        expect(() => new ArticleProvider(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new ArticleProvider(" ab "))).toBeInstanceOf(InvalidArticleProviderException);
        expect(() => new ArticleProvider(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new ArticleProvider("Tech Supplies").equals(new ArticleProvider(" Tech Supplies "))).toBe(true);
        expect(new ArticleProvider("Tech Supplies").equals(new ArticleProvider("Other value"))).toBe(false);
    });
});
