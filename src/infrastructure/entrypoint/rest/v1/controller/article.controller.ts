import {Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put} from "@nestjs/common";
import {ApiTags} from "@nestjs/swagger";
import {CreateArticleUseCase} from "../../../../../application/port/in/create-article.use-case";
import {UpdateArticleUseCase} from "../../../../../application/port/in/update-article.use-case";
import {DeleteArticleUseCase} from "../../../../../application/port/in/delete-article.use-case";
import {GetArticleByIdUseCase} from "../../../../../application/port/in/get-article-by-id.use-case";
import {GetAllArticlesUseCase} from "../../../../../application/port/in/get-all-articles.use-case";
import {CreateArticleRestRequest} from "../dto/request/create-article-rest.request";
import {UpdateArticleRestRequest} from "../dto/request/update-article-rest.request";
import {ArticleRestResponse} from "../dto/response/article-rest.response";
import {ArticleRestMapper} from "../mapper/article-rest.mapper";
import {Roles} from "../../../../security/decorator/roles.decorator";
import {UserRole} from "../../../../../domain/enum/user-role.enum";
import {ArticleControllerDocs} from "./docs/article-controller.docs";

@ApiTags(ArticleControllerDocs.TAG)
@Controller("api/v1/articles")
export class ArticleController {

    public constructor(
        private readonly createArticleUseCase: CreateArticleUseCase,
        private readonly updateArticleUseCase: UpdateArticleUseCase,
        private readonly deleteArticleUseCase: DeleteArticleUseCase,
        private readonly getArticleByIdUseCase: GetArticleByIdUseCase,
        private readonly getAllArticlesUseCase: GetAllArticlesUseCase
    ) {}

    @ArticleControllerDocs.create()
    @Roles(UserRole.ADMIN)
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() request: CreateArticleRestRequest): Promise<ArticleRestResponse> {
        const command = ArticleRestMapper.toCreateCommand(request);
        const article = await this.createArticleUseCase.execute(command);
        return ArticleRestMapper.toResponse(article);
    }

    @ArticleControllerDocs.getAll()
    @Roles(UserRole.ADMIN, UserRole.REVIEWER, UserRole.MEMBER)
    @Get()
    public async getAll(): Promise<ArticleRestResponse[]> {
        const articles = await this.getAllArticlesUseCase.execute();
        return ArticleRestMapper.toResponseList(articles);
    }

    @ArticleControllerDocs.getById()
    @Roles(UserRole.ADMIN, UserRole.REVIEWER, UserRole.MEMBER)
    @Get(":id")
    public async getById(@Param("id") id: string): Promise<ArticleRestResponse> {
        const query = ArticleRestMapper.toGetByIdQuery(id);
        const article = await this.getArticleByIdUseCase.execute(query);
        return ArticleRestMapper.toResponse(article);
    }

    @ArticleControllerDocs.update()
    @Roles(UserRole.ADMIN)
    @Put(":id")
    public async update(@Param("id") id: string, @Body() request: UpdateArticleRestRequest): Promise<ArticleRestResponse> {
        const command = ArticleRestMapper.toUpdateCommand(id, request);
        const article = await this.updateArticleUseCase.execute(command);
        return ArticleRestMapper.toResponse(article);
    }

    @ArticleControllerDocs.delete()
    @Roles(UserRole.ADMIN)
    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    public async delete(@Param("id") id: string): Promise<void> {
        const command = ArticleRestMapper.toDeleteCommand(id);
        await this.deleteArticleUseCase.execute(command);
    }
}
