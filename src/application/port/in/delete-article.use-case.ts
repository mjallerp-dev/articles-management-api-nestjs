import {DeleteArticleCommand} from "../../service/dto/command/delete-article.command";

export abstract class DeleteArticleUseCase {

    public abstract execute(command: DeleteArticleCommand): Promise<void>;
}
