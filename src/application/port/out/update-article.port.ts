import {ArticleModel} from "../../../domain/model/article.model";

export abstract class UpdateArticlePort {

    public abstract update(article: ArticleModel): Promise<ArticleModel>;
}
