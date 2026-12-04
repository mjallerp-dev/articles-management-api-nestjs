import {ArticleSalePrice} from "../../../src/domain/value-object/article-sale-price";
import {InvalidArticleSalePriceException} from "../../../src/domain/exception/article-sale-price.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleSalePrice", () => {

    it("should keep a valid value", () => {
        const price = new ArticleSalePrice(1500.5);

        expect(price.value).toBe(1500.5);
        expect(price.toString()).toBe("1500.50");
    });

    it.each([
        [10.005, 10.01],
        [10.004, 10],
        [1.005, 1.01],
        [1234567.005, 1234567.01],
        [0.015, 0.02]
    ])("should round %p half up to %p", (value, expected) => {
        expect(new ArticleSalePrice(value).value).toBe(expected);
    });

    it("should keep huge values without rounding", () => {
        expect(new ArticleSalePrice(1e15).value).toBe(1e15);
    });

    it.each([null, undefined, Number.NaN, Number.POSITIVE_INFINITY])("should reject an empty value (%p)", (value) => {
        expect(thrownBy(() => new ArticleSalePrice(value as unknown as number))).toBeInstanceOf(InvalidArticleSalePriceException);
        expect(() => new ArticleSalePrice(value as unknown as number)).toThrow("must not be empty");
    });

    it.each([0, -5, 0.004, -0.004])("should reject a value that is not greater than zero after rounding (%p)", (value) => {
        expect(() => new ArticleSalePrice(value)).toThrow("sale price must be greater than zero");
    });

    it("should compare by rounded value", () => {
        expect(new ArticleSalePrice(10.005).equals(new ArticleSalePrice(10.01))).toBe(true);
        expect(new ArticleSalePrice(10).equals(new ArticleSalePrice(11))).toBe(false);
    });
});
