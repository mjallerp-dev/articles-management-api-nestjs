import {Injectable} from "@nestjs/common";
import {CreateArticleUseCase} from "../port/in/create-article.use-case";
import {CreateArticleCommand} from "./dto/command/create-article.command";
import {SaveArticlePort} from "../port/out/save-article.port";
import {GetArticleByIdPort} from "../port/out/get-article-by-id.port";
import {ArticleApplicationMapper} from "./mapper/article-application.mapper";
import {ArticleAlreadyExistsException} from "../../domain/exception/article-already-exists.exception";
import {ArticleModel} from "../../domain/model/article.model";
import {ArticleId} from "../../domain/value-object/article-id";

@Injectable()
export class CreateArticleService implements CreateArticleUseCase {

    private readonly saveArticlePort: SaveArticlePort;
    private readonly getArticleByIdPort: GetArticleByIdPort;

    public constructor(saveArticlePort: SaveArticlePort, getArticleByIdPort: GetArticleByIdPort) {
        this.saveArticlePort = saveArticlePort;
        this.getArticleByIdPort = getArticleByIdPort;
    }

    public async execute(command: CreateArticleCommand): Promise<ArticleModel> {
        const articleToSave = ArticleApplicationMapper.fromCreateCommandToModel(command);
        await this.ensureIdIsNotTaken(articleToSave.id);
        return this.saveArticlePort.save(articleToSave);
    }

    private async ensureIdIsNotTaken(articleId: ArticleId): Promise<void> {
        const existingArticle = await this.getArticleByIdPort.getById(articleId);
        if (existingArticle !== null) {
            throw ArticleAlreadyExistsException.becauseIdAlreadyExists(articleId.value);
        }
    }
}
