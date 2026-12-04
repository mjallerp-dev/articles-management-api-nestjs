import {ArticleId} from "../../../domain/value-object/article-id";

export abstract class DeleteArticlePort {

    public abstract delete(articleId: ArticleId): Promise<void>;
}
