import {ArticleModel} from "../../../domain/model/article.model";
import {ArticleId} from "../../../domain/value-object/article-id";

export abstract class GetArticleByIdPort {

    public abstract getById(articleId: ArticleId): Promise<ArticleModel | null>;
}
