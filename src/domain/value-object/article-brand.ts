import {InvalidArticleBrandException} from "../exception/article-brand.exception";

export class ArticleBrand {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleBrand cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleBrand.validateNotEmpty(normalizedValue);
        ArticleBrand.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleBrandException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < ArticleBrand.MINIMUM_LENGTH) {
            throw InvalidArticleBrandException.becauseLengthIsTooShort(ArticleBrand.MINIMUM_LENGTH);
        }
    }

    public equals(other: ArticleBrand): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
