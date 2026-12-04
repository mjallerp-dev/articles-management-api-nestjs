import {ArticleFixture} from "../../fixtures/article.fixture";
import {ArticleCreatedDomainEvent} from "../../../src/domain/domain-event/article-created.event";
import {ArticleUpdatedDomainEvent} from "../../../src/domain/domain-event/article-updated.event";
import {ArticleDeletedDomainEvent} from "../../../src/domain/domain-event/article-deleted.event";
import {ArticleId} from "../../../src/domain/value-object/article-id";

describe("Article domain events", () => {

    const article = ArticleFixture.anArticle();
    const expectedPayload = {
        id: "ART-0001",
        description: "Laptop 14 inches",
        provider: "Tech Supplies",
        brand: "Lenovo",
        model: "IdeaPad 3",
        category: "electronica",
        store: "Main Store",
        quantity: "10",
        purchasePrice: "1500.50",
        salePrice: "1999.99",
        iva: "19.00"
    };

    it("should describe a created article", () => {
        const event = new ArticleCreatedDomainEvent(article);

        expect(event.getEventName()).toBe("article.created");
        expect(event.getArticle()).toBe(article);
        expect(event.payload()).toEqual(expectedPayload);
    });

    it("should describe an updated article", () => {
        const event = new ArticleUpdatedDomainEvent(article);

        expect(event.getEventName()).toBe("article.updated");
        expect(event.getArticle()).toBe(article);
        expect(event.payload()).toEqual(expectedPayload);
    });

    it("should describe a deleted article", () => {
        const articleId = new ArticleId("ART-0001");

        const event = new ArticleDeletedDomainEvent(articleId);

        expect(event.getEventName()).toBe("article.deleted");
        expect(event.getArticleId()).toBe(articleId);
        expect(event.payload()).toEqual({id: "ART-0001"});
    });
});
