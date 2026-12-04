import {Module} from "@nestjs/common";
import {DatabaseModule} from "./database.module";
import {CreateArticleUseCase} from "../../application/port/in/create-article.use-case";
import {UpdateArticleUseCase} from "../../application/port/in/update-article.use-case";
import {DeleteArticleUseCase} from "../../application/port/in/delete-article.use-case";
import {GetArticleByIdUseCase} from "../../application/port/in/get-article-by-id.use-case";
import {GetAllArticlesUseCase} from "../../application/port/in/get-all-articles.use-case";
import {SaveArticlePort} from "../../application/port/out/save-article.port";
import {UpdateArticlePort} from "../../application/port/out/update-article.port";
import {DeleteArticlePort} from "../../application/port/out/delete-article.port";
import {GetArticleByIdPort} from "../../application/port/out/get-article-by-id.port";
import {GetAllArticlesPort} from "../../application/port/out/get-all-articles.port";
import {CreateArticleService} from "../../application/service/create-article.service";
import {UpdateArticleService} from "../../application/service/update-article.service";
import {DeleteArticleService} from "../../application/service/delete-article.service";
import {GetArticleByIdService} from "../../application/service/get-article-by-id.service";
import {GetAllArticlesService} from "../../application/service/get-all-articles.service";
import {ArticlePostgreSqlRepository} from "../adapter/persistence/repository/article-postgresql.repository";
import {ArticleController} from "../entrypoint/rest/v1/controller/article.controller";

@Module({
    imports: [DatabaseModule],
    controllers: [ArticleController],
    providers: [
        ArticlePostgreSqlRepository,
        {provide: SaveArticlePort, useExisting: ArticlePostgreSqlRepository},
        {provide: UpdateArticlePort, useExisting: ArticlePostgreSqlRepository},
        {provide: DeleteArticlePort, useExisting: ArticlePostgreSqlRepository},
        {provide: GetArticleByIdPort, useExisting: ArticlePostgreSqlRepository},
        {provide: GetAllArticlesPort, useExisting: ArticlePostgreSqlRepository},

        {provide: CreateArticleUseCase, useClass: CreateArticleService},
        {provide: UpdateArticleUseCase, useClass: UpdateArticleService},
        {provide: DeleteArticleUseCase, useClass: DeleteArticleService},
        {provide: GetArticleByIdUseCase, useClass: GetArticleByIdService},
        {provide: GetAllArticlesUseCase, useClass: GetAllArticlesService}
    ],
    exports: [CreateArticleUseCase, UpdateArticleUseCase, DeleteArticleUseCase, GetArticleByIdUseCase, GetAllArticlesUseCase]
})
export class ArticleModule {}
