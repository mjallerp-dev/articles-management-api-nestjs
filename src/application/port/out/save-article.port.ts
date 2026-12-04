import {ArticleModel} from "../../../domain/model/article.model";

export abstract class SaveArticlePort {

    public abstract save(article: ArticleModel): Promise<ArticleModel>;
}
