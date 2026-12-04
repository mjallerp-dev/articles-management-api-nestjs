import {ArticleStore} from "../../../src/domain/value-object/article-store";
import {InvalidArticleStoreException} from "../../../src/domain/exception/article-store.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleStore", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new ArticleStore("  Main Store  ");

        expect(valueObject.value).toBe("Main Store");
        expect(valueObject.toString()).toBe("Main Store");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new ArticleStore("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new ArticleStore(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleStore(value))).toBeInstanceOf(InvalidArticleStoreException);
        expect(() => new ArticleStore(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new ArticleStore(" ab "))).toBeInstanceOf(InvalidArticleStoreException);
        expect(() => new ArticleStore(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new ArticleStore("Main Store").equals(new ArticleStore(" Main Store "))).toBe(true);
        expect(new ArticleStore("Main Store").equals(new ArticleStore("Other value"))).toBe(false);
    });
});
