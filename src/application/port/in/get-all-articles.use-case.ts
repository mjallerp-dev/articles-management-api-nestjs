import {ArticleModel} from "../../../domain/model/article.model";

export abstract class GetAllArticlesUseCase {

    public abstract execute(): Promise<ArticleModel[]>;
}
