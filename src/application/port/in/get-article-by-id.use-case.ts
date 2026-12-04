import {ArticleModel} from "../../../domain/model/article.model";
import {GetArticleByIdQuery} from "../../service/dto/query/get-article-by-id.query";

export abstract class GetArticleByIdUseCase {

    public abstract execute(query: GetArticleByIdQuery): Promise<ArticleModel>;
}
