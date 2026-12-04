import {ArticleIva} from "../../../src/domain/value-object/article-iva";
import {InvalidArticleIvaException} from "../../../src/domain/exception/article-iva.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleIva", () => {

    it.each([0, 19, 100])("should accept the limit or a valid value (%p)", (value) => {
        expect(new ArticleIva(value).value).toBe(value);
    });

    it("should round half up to 2 decimals", () => {
        const iva = new ArticleIva(19.125);

        expect(iva.value).toBe(19.13);
        expect(iva.toString()).toBe("19.13");
    });

    it("should accept values that round into the range", () => {
        expect(new ArticleIva(100.004).value).toBe(100);
        expect(new ArticleIva(-0.004).value === 0).toBe(true);
        expect(new ArticleIva(-0.004).toString()).toBe("0.00");
    });

    it.each([null, undefined, Number.NaN, Number.NEGATIVE_INFINITY])("should reject an empty value (%p)", (value) => {
        expect(thrownBy(() => new ArticleIva(value as unknown as number))).toBeInstanceOf(InvalidArticleIvaException);
        expect(() => new ArticleIva(value as unknown as number)).toThrow("must not be empty");
    });

    it("should reject a negative value", () => {
        expect(() => new ArticleIva(-0.01)).toThrow("greater than or equal to zero");
    });

    it.each([100.01, 1e15])("should reject a value above one hundred (%p)", (value) => {
        expect(() => new ArticleIva(value)).toThrow("less than or equal to one hundred");
    });

    it("should compare by value", () => {
        expect(new ArticleIva(19).equals(new ArticleIva(19.001))).toBe(true);
        expect(new ArticleIva(19).equals(new ArticleIva(5))).toBe(false);
    });
});
