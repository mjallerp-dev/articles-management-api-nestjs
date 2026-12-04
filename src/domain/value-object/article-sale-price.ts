import {InvalidArticleSalePriceException} from "../exception/article-sale-price.exception";

export class ArticleSalePrice {

    private static readonly SCALE = 2;
    private static readonly NO_DECIMALS_THRESHOLD = 1e15;
    private static readonly SIGNIFICANT_DIGITS = 15;
    public readonly value: number;

    public constructor(value: number) {
        ArticleSalePrice.validateNotEmpty(value);
        const normalizedValue = ArticleSalePrice.roundHalfUp(value);
        ArticleSalePrice.validateGreaterThanZero(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(value: number): void {
        if (value == null || !Number.isFinite(value)) {
            throw InvalidArticleSalePriceException.becauseValueIsEmpty();
        }
    }

    private static validateGreaterThanZero(normalizedValue: number): void {
        if (normalizedValue <= 0) {
            throw InvalidArticleSalePriceException.becauseMustBeGreaterThanZero();
        }
    }

    private static roundHalfUp(value: number): number {
        if (Math.abs(value) >= ArticleSalePrice.NO_DECIMALS_THRESHOLD) {
            return value;
        }
        const sign = value < 0 ? -1 : 1;
        const factor = 10 ** ArticleSalePrice.SCALE;
        const shifted = Math.round(Number((Math.abs(value) * factor).toPrecision(ArticleSalePrice.SIGNIFICANT_DIGITS)));
        return (sign * shifted) / factor;
    }

    public equals(other: ArticleSalePrice): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value.toFixed(ArticleSalePrice.SCALE);
    }
}
