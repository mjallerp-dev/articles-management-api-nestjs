import {InvalidArticleCategoryException} from "../exception/article-category.exception";

export enum ArticleCategory {
    ELECTRONICA = "electronica",
    ROPA = "ropa",
    CALZADO = "calzado",
    ALIMENTOS = "alimentos",
    BEBIDAS = "bebidas",
    HOGAR = "hogar",
    BELLEZA = "belleza",
    DEPORTES = "deportes",
    PAPELERIA = "papeleria",
    FERRETERIA = "ferreteria",
    OTROS = "otros",
}

export namespace ArticleCategory {

    export function fromString(value: string): ArticleCategory {
        const normalizedValue = value?.toLowerCase();
        for (const category of Object.values(ArticleCategory)) {
            if (category === normalizedValue) {
                return category;
            }
        }
        throw InvalidArticleCategoryException.becauseValueIsInvalid(value);
    }
}
