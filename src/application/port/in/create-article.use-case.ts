import {ArticleModel} from "../../../domain/model/article.model";
import {CreateArticleCommand} from "../../service/dto/command/create-article.command";

export abstract class CreateArticleUseCase {

    public abstract execute(command: CreateArticleCommand): Promise<ArticleModel>;
}
