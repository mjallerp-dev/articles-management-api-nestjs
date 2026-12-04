import {ArticleModel} from "../model/article.model";
import {DomainEvent} from "./domain.event";

export class ArticleUpdatedDomainEvent extends DomainEvent {

    private static readonly EVENT_NAME = "article.updated";

    private readonly article: ArticleModel;

    public constructor(article: ArticleModel) {
        super(ArticleUpdatedDomainEvent.EVENT_NAME);
        this.article = article;
    }

    public getArticle(): ArticleModel {
        return this.article;
    }

    public payload(): Record<string, string> {
        return {
            id: this.article.id.value,
            description: this.article.description.value,
            provider: this.article.provider.value,
            brand: this.article.brand.value,
            model: this.article.model.value,
            category: this.article.category,
            store: this.article.store.value,
            quantity: this.article.quantity.toString(),
            purchasePrice: this.article.purchasePrice.toString(),
            salePrice: this.article.salePrice.toString(),
            iva: this.article.iva.toString()
        };
    }
}
