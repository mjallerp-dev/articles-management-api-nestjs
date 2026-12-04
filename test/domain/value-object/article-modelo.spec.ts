import {ArticleModelo} from "../../../src/domain/value-object/article-modelo";
import {InvalidArticleModeloException} from "../../../src/domain/exception/article-modelo.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleModelo", () => {

    it("should keep a valid value trimmed", () => {
        const valueObject = new ArticleModelo("  IdeaPad 3  ");

        expect(valueObject.value).toBe("IdeaPad 3");
        expect(valueObject.toString()).toBe("IdeaPad 3");
    });

    it("should accept a value with exactly the minimum length", () => {
        expect(new ArticleModelo("abc").value).toBe("abc");
    });

    it("should reject null", () => {
        expect(() => new ArticleModelo(null as unknown as string)).toThrow(TypeError);
    });

    it.each(["", "   "])("should reject an empty value (%j)", (value) => {
        expect(thrownBy(() => new ArticleModelo(value))).toBeInstanceOf(InvalidArticleModeloException);
        expect(() => new ArticleModelo(value)).toThrow("must not be empty");
    });

    it("should reject a value shorter than the minimum length", () => {
        expect(thrownBy(() => new ArticleModelo(" ab "))).toBeInstanceOf(InvalidArticleModeloException);
        expect(() => new ArticleModelo(" ab ")).toThrow("at least 3 characters");
    });

    it("should compare by value", () => {
        expect(new ArticleModelo("IdeaPad 3").equals(new ArticleModelo(" IdeaPad 3 "))).toBe(true);
        expect(new ArticleModelo("IdeaPad 3").equals(new ArticleModelo("Other value"))).toBe(false);
    });
});
