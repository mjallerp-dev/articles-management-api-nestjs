import {ArticleQuantity} from "../../../src/domain/value-object/article-quantity";
import {InvalidArticleQuantityException} from "../../../src/domain/exception/article-quantity.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleQuantity", () => {

    it.each([0, 1, 250])("should accept a whole number greater than or equal to zero (%p)", (value) => {
        const quantity = new ArticleQuantity(value);

        expect(quantity.value).toBe(value);
        expect(quantity.toString()).toBe(String(value));
    });

    it.each([null, undefined])("should reject an empty value (%p)", (value) => {
        expect(thrownBy(() => new ArticleQuantity(value as unknown as number))).toBeInstanceOf(InvalidArticleQuantityException);
        expect(() => new ArticleQuantity(value as unknown as number)).toThrow("must not be empty");
    });

    it.each([2.5, Number.NaN, Number.POSITIVE_INFINITY])("should reject a value that is not a whole number (%p)", (value) => {
        expect(() => new ArticleQuantity(value)).toThrow("must be a whole number");
    });

    it("should reject a negative value", () => {
        expect(() => new ArticleQuantity(-1)).toThrow("greater than or equal to zero");
    });

    it("should compare by value", () => {
        expect(new ArticleQuantity(3).equals(new ArticleQuantity(3))).toBe(true);
        expect(new ArticleQuantity(3).equals(new ArticleQuantity(4))).toBe(false);
    });
});
