import {ArticleModel} from "../../../domain/model/article.model";

export abstract class GetAllArticlesPort {

    public abstract getAll(): Promise<ArticleModel[]>;
}
