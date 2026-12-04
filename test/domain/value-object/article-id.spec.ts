import {ArticleId} from "../../../src/domain/value-object/article-id";
import {InvalidArticleIdException} from "../../../src/domain/exception/article-id.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleId", () => {

    it("should keep a valid value trimmed", () => {
        const id = new ArticleId("  ART-0001  ");

        expect(id.value).toBe("ART-0001");
        expect(id.toString()).toBe("ART-0001");
    });

    it("should reject null", () => {
        expect(() => new ArticleId(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleId(value))).toBeInstanceOf(InvalidArticleIdException);
        expect(() => new ArticleId(value)).toThrow("must not be empty");
    });

    it("should compare by value", () => {
        expect(new ArticleId("ART-0001").equals(new ArticleId(" ART-0001 "))).toBe(true);
        expect(new ArticleId("ART-0001").equals(new ArticleId("other"))).toBe(false);
    });
});
