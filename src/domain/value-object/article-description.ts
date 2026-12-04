import {InvalidArticleDescriptionException} from "../exception/article-description.exception";

export class ArticleDescription {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleDescription cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleDescription.validateNotEmpty(normalizedValue);
        ArticleDescription.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleDescriptionException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < ArticleDescription.MINIMUM_LENGTH) {
            throw InvalidArticleDescriptionException.becauseLengthIsTooShort(ArticleDescription.MINIMUM_LENGTH);
        }
    }

    public equals(other: ArticleDescription): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
