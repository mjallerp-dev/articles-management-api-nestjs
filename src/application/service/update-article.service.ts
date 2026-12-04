import {Injectable} from "@nestjs/common";
import {UpdateArticleUseCase} from "../port/in/update-article.use-case";
import {UpdateArticleCommand} from "./dto/command/update-article.command";
import {UpdateArticlePort} from "../port/out/update-article.port";
import {GetArticleByIdPort} from "../port/out/get-article-by-id.port";
import {ArticleApplicationMapper} from "./mapper/article-application.mapper";
import {ArticleNotFoundException} from "../../domain/exception/article-not-found.exception";
import {ArticleModel} from "../../domain/model/article.model";
import {ArticleId} from "../../domain/value-object/article-id";

@Injectable()
export class UpdateArticleService implements UpdateArticleUseCase {

    private readonly updateArticlePort: UpdateArticlePort;
    private readonly getArticleByIdPort: GetArticleByIdPort;

    public constructor(updateArticlePort: UpdateArticlePort, getArticleByIdPort: GetArticleByIdPort) {
        this.updateArticlePort = updateArticlePort;
        this.getArticleByIdPort = getArticleByIdPort;
    }

    public async execute(command: UpdateArticleCommand): Promise<ArticleModel> {
        const articleToUpdate = ArticleApplicationMapper.fromUpdateCommandToModel(command);
        await this.ensureArticleExists(articleToUpdate.id);
        return this.updateArticlePort.update(articleToUpdate);
    }

    private async ensureArticleExists(articleId: ArticleId): Promise<void> {
        const article = await this.getArticleByIdPort.getById(articleId);
        if (article === null) {
            throw ArticleNotFoundException.becauseIdWasNotFound(articleId.value);
        }
    }
}
