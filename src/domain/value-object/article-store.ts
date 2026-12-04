import {InvalidArticleStoreException} from "../exception/article-store.exception";

export class ArticleStore {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleStore cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleStore.validateNotEmpty(normalizedValue);
        ArticleStore.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleStoreException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < ArticleStore.MINIMUM_LENGTH) {
            throw InvalidArticleStoreException.becauseLengthIsTooShort(ArticleStore.MINIMUM_LENGTH);
        }
    }

    public equals(other: ArticleStore): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
