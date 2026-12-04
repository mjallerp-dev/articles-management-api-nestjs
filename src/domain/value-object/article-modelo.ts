import {InvalidArticleModeloException} from "../exception/article-modelo.exception";

export class ArticleModelo {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("ArticleModelo cannot be null");
        }
        const normalizedValue = value.trim();
        ArticleModelo.validateNotEmpty(normalizedValue);
        ArticleModelo.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidArticleModeloException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < ArticleModelo.MINIMUM_LENGTH) {
            throw InvalidArticleModeloException.becauseLengthIsTooShort(ArticleModelo.MINIMUM_LENGTH);
        }
    }

    public equals(other: ArticleModelo): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
