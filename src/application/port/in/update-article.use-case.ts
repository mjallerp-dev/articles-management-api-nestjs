import {ArticleModel} from "../../../domain/model/article.model";
import {UpdateArticleCommand} from "../../service/dto/command/update-article.command";

export abstract class UpdateArticleUseCase {

    public abstract execute(command: UpdateArticleCommand): Promise<ArticleModel>;
}
