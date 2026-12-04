import {InvalidArticleIdException} from "../exception/article-id.exception";

export class ArticleId {

    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleId cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleId.validateNotEmpty(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleIdException.becauseValueIsEmpty();
        }
    }

    public equals(other: ArticleId): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
