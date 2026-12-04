import {Injectable} from "@nestjs/common";
import {DeleteArticleUseCase} from "../port/in/delete-article.use-case";
import {DeleteArticleCommand} from "./dto/command/delete-article.command";
import {DeleteArticlePort} from "../port/out/delete-article.port";
import {GetArticleByIdPort} from "../port/out/get-article-by-id.port";
import {ArticleApplicationMapper} from "./mapper/article-application.mapper";
import {ArticleNotFoundException} from "../../domain/exception/article-not-found.exception";
import {ArticleId} from "../../domain/value-object/article-id";

@Injectable()
export class DeleteArticleService implements DeleteArticleUseCase {

    private readonly deleteArticlePort: DeleteArticlePort;
    private readonly getArticleByIdPort: GetArticleByIdPort;

    public constructor(deleteArticlePort: DeleteArticlePort, getArticleByIdPort: GetArticleByIdPort) {
        this.deleteArticlePort = deleteArticlePort;
        this.getArticleByIdPort = getArticleByIdPort;
    }

    public async execute(command: DeleteArticleCommand): Promise<void> {
        const articleId = ArticleApplicationMapper.fromDeleteCommandToArticleId(command);
        await this.ensureArticleExists(articleId);
        await this.deleteArticlePort.delete(articleId);
    }

    private async ensureArticleExists(articleId: ArticleId): Promise<void> {
        const article = await this.getArticleByIdPort.getById(articleId);
        if (article === null) {
            throw ArticleNotFoundException.becauseIdWasNotFound(articleId.value);
        }
    }
}
