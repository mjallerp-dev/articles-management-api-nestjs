import {Injectable} from "@nestjs/common";
import {GetArticleByIdUseCase} from "../port/in/get-article-by-id.use-case";
import {GetArticleByIdQuery} from "./dto/query/get-article-by-id.query";
import {GetArticleByIdPort} from "../port/out/get-article-by-id.port";
import {ArticleApplicationMapper} from "./mapper/article-application.mapper";
import {ArticleNotFoundException} from "../../domain/exception/article-not-found.exception";
import {ArticleModel} from "../../domain/model/article.model";

@Injectable()
export class GetArticleByIdService implements GetArticleByIdUseCase {

    private readonly getArticleByIdPort: GetArticleByIdPort;

    public constructor(getArticleByIdPort: GetArticleByIdPort) {
        this.getArticleByIdPort = getArticleByIdPort;
    }

    public async execute(query: GetArticleByIdQuery): Promise<ArticleModel> {
        const articleId = ArticleApplicationMapper.fromGetArticleByIdQueryToArticleId(query);
        const article = await this.getArticleByIdPort.getById(articleId);
        if (article === null) {
            throw ArticleNotFoundException.becauseIdWasNotFound(articleId.value);
        }
        return article;
    }
}
