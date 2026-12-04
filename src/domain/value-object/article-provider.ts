import {InvalidArticleProviderException} from "../exception/article-provider.exception";

export class ArticleProvider {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleProvider cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleProvider.validateNotEmpty(normalizedValue);
        ArticleProvider.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleProviderException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < ArticleProvider.MINIMUM_LENGTH) {
            throw InvalidArticleProviderException.becauseLengthIsTooShort(ArticleProvider.MINIMUM_LENGTH);
        }
    }

    public equals(other: ArticleProvider): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
