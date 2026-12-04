import {InvalidArticlePurchasePriceException} from "../exception/article-purchase-price.exception";

export class ArticlePurchasePrice {

    private static readonly SCALE = 2;
    private static readonly NO_DECIMALS_THRESHOLD = 1e15;
    private static readonly SIGNIFICANT_DIGITS = 15;
    public readonly value: number;

    public constructor(value: number) {
        ArticlePurchasePrice.validateNotEmpty(value);
        const normalizedValue = ArticlePurchasePrice.roundHalfUp(value);
        ArticlePurchasePrice.validateGreaterThanZero(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(value: number): void {
        if (value == null || !Number.isFinite(value)) {
            throw InvalidArticlePurchasePriceException.becauseValueIsEmpty();
        }
    }

    private static validateGreaterThanZero(normalizedValue: number): void {
        if (normalizedValue <= 0) {
            throw InvalidArticlePurchasePriceException.becauseMustBeGreaterThanZero();
        }
    }

    private static roundHalfUp(value: number): number {
        if (Math.abs(value) >= ArticlePurchasePrice.NO_DECIMALS_THRESHOLD) {
            return value;
        }
        const sign = value < 0 ? -1 : 1;
        const factor = 10 ** ArticlePurchasePrice.SCALE;
        const shifted = Math.round(Number((Math.abs(value) * factor).toPrecision(ArticlePurchasePrice.SIGNIFICANT_DIGITS)));
        return (sign * shifted) / factor;
    }

    public equals(other: ArticlePurchasePrice): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value.toFixed(ArticlePurchasePrice.SCALE);
    }
}
