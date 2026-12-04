import {ArticlePurchasePrice} from "../../../src/domain/value-object/article-purchase-price";
import {InvalidArticlePurchasePriceException} from "../../../src/domain/exception/article-purchase-price.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticlePurchasePrice", () => {

    it("should keep a valid value", () => {
        const price = new ArticlePurchasePrice(1500.5);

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
        expect(new ArticlePurchasePrice(value).value).toBe(expected);
    });

    it("should keep huge values without rounding", () => {
        expect(new ArticlePurchasePrice(1e15).value).toBe(1e15);
    });

    it.each([null, undefined, Number.NaN, Number.POSITIVE_INFINITY])("should reject an empty value (%p)", (value) => {
        expect(thrownBy(() => new ArticlePurchasePrice(value as unknown as number))).toBeInstanceOf(InvalidArticlePurchasePriceException);
        expect(() => new ArticlePurchasePrice(value as unknown as number)).toThrow("must not be empty");
    });

    it.each([0, -5, 0.004, -0.004])("should reject a value that is not greater than zero after rounding (%p)", (value) => {
        expect(() => new ArticlePurchasePrice(value)).toThrow("purchase price must be greater than zero");
    });

    it("should compare by rounded value", () => {
        expect(new ArticlePurchasePrice(10.005).equals(new ArticlePurchasePrice(10.01))).toBe(true);
        expect(new ArticlePurchasePrice(10).equals(new ArticlePurchasePrice(11))).toBe(false);
    });
});
