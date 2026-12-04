import {InvalidArticleQuantityException} from "../exception/article-quantity.exception";

export class ArticleQuantity {

    private static readonly MINIMUM_VALUE = 0;
    public readonly value: number;

    public constructor(value: number) {
        ArticleQuantity.validateNotEmpty(value);
        ArticleQuantity.validateInteger(value);
        ArticleQuantity.validateNotNegative(value);
        this.value = value;
    }

    private static validateNotEmpty(value: number): void {
        if (value == null) {
            throw InvalidArticleQuantityException.becauseValueIsEmpty();
        }
    }

    private static validateInteger(value: number): void {
        if (!Number.isInteger(value)) {
            throw InvalidArticleQuantityException.becauseMustBeAnInteger();
        }
    }

    private static validateNotNegative(value: number): void {
        if (value < ArticleQuantity.MINIMUM_VALUE) {
            throw InvalidArticleQuantityException.becauseMustBeGreaterThanOrEqualToZero();
        }
    }

    public equals(other: ArticleQuantity): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return String(this.value);
    }
}
