import {InvalidArticleIvaException} from "../exception/article-iva.exception";

export class ArticleIva {

    private static readonly SCALE = 2;
    private static readonly NO_DECIMALS_THRESHOLD = 1e15;
    private static readonly SIGNIFICANT_DIGITS = 15;
    private static readonly MINIMUM_VALUE = 0;
    private static readonly MAXIMUM_VALUE = 100;
    public readonly value: number;

    public constructor(value: number) {
        ArticleIva.validateNotEmpty(value);
        const normalizedValue = ArticleIva.roundHalfUp(value);
        ArticleIva.validateNotNegative(normalizedValue);
        ArticleIva.validateNotAboveMaximum(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(value: number): void {
        if (value == null || !Number.isFinite(value)) {
            throw InvalidArticleIvaException.becauseValueIsEmpty();
        }
    }

    private static validateNotNegative(normalizedValue: number): void {
        if (normalizedValue < ArticleIva.MINIMUM_VALUE) {
            throw InvalidArticleIvaException.becauseMustBeGreaterThanOrEqualToZero();
        }
    }

    private static validateNotAboveMaximum(normalizedValue: number): void {
        if (normalizedValue > ArticleIva.MAXIMUM_VALUE) {
            throw InvalidArticleIvaException.becauseMustBeLessThanOrEqualToOneHundred();
        }
    }

    private static roundHalfUp(value: number): number {
        if (Math.abs(value) >= ArticleIva.NO_DECIMALS_THRESHOLD) {
            return value;
        }
        const sign = value < 0 ? -1 : 1;
        const factor = 10 ** ArticleIva.SCALE;
        const shifted = Math.round(Number((Math.abs(value) * factor).toPrecision(ArticleIva.SIGNIFICANT_DIGITS)));
        return (sign * shifted) / factor;
    }

    public equals(other: ArticleIva): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value.toFixed(ArticleIva.SCALE);
    }
}
