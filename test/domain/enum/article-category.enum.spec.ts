import {ArticleCategory} from "../../../src/domain/enum/article-category.enum";
import {InvalidArticleCategoryException} from "../../../src/domain/exception/article-category.exception";
import {thrownBy} from "../../fixtures/error.fixture";

describe("ArticleCategory", () => {

    it.each(["electronica", "ELECTRONICA", "Electronica"])("should resolve %j ignoring case", (value) => {
        expect(ArticleCategory.fromString(value)).toBe(ArticleCategory.ELECTRONICA);
    });

    it("should resolve every category from its own value", () => {
        const categories = Object.values(ArticleCategory).filter((value) => typeof value === "string");

        expect(categories).toHaveLength(11);
        for (const category of categories) {
            expect(ArticleCategory.fromString(category)).toBe(category);
        }
    });

    it.each(["juguetes", "", "fromString"])("should reject an unknown category (%j)", (value) => {
        expect(thrownBy(() => ArticleCategory.fromString(value))).toBeInstanceOf(InvalidArticleCategoryException);
        expect(() => ArticleCategory.fromString(value)).toThrow(`The article category '${value}' is not valid.`);
    });

    it("should reject null", () => {
        expect(thrownBy(() => ArticleCategory.fromString(null as unknown as string))).toBeInstanceOf(InvalidArticleCategoryException);
    });
});
