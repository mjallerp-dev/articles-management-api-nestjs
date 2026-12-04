import {ArticleId} from "../value-object/article-id";
import {DomainEvent} from "./domain.event";

export class ArticleDeletedDomainEvent extends DomainEvent {

    private static readonly EVENT_NAME = "article.deleted";

    private readonly articleId: ArticleId;

    public constructor(articleId: ArticleId) {
        super(ArticleDeletedDomainEvent.EVENT_NAME);
        this.articleId = articleId;
    }

    public getArticleId(): ArticleId {
        return this.articleId;
    }

    public payload(): Record<string, string> {
        return {
            id: this.articleId.value
        };
    }
}
