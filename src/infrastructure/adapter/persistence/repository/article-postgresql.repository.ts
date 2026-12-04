import {Injectable} from "@nestjs/common";
import {Pool} from "pg";
import {SaveArticlePort} from "../../../../application/port/out/save-article.port";
import {UpdateArticlePort} from "../../../../application/port/out/update-article.port";
import {DeleteArticlePort} from "../../../../application/port/out/delete-article.port";
import {GetArticleByIdPort} from "../../../../application/port/out/get-article-by-id.port";
import {GetAllArticlesPort} from "../../../../application/port/out/get-all-articles.port";
import {ArticleNotFoundException} from "../../../../domain/exception/article-not-found.exception";
import {ArticleModel} from "../../../../domain/model/article.model";
import {ArticleId} from "../../../../domain/value-object/article-id";
import {ArticleEntity} from "../entity/article.entity";
import {ArticlePersistenceDto} from "../dto/article-persistence.dto";
import {ArticlePersistenceMapper} from "../mapper/article-persistence.mapper";
import {PersistenceException} from "../exception/persistence.exception";

@Injectable()
export class ArticlePostgreSqlRepository
    implements SaveArticlePort, UpdateArticlePort, DeleteArticlePort, GetArticleByIdPort, GetAllArticlesPort {

    private static readonly SQL_INSERT =
        "INSERT INTO articles (id, description, provider, brand, model, category, store, quantity, " +
        "purchase_price, sale_price, iva, created_at, updated_at) " +
        "VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW(), NOW())";

    private static readonly SQL_UPDATE =
        "UPDATE articles SET description = $1, provider = $2, brand = $3, model = $4, category = $5, " +
        "store = $6, quantity = $7, purchase_price = $8, sale_price = $9, iva = $10, updated_at = NOW() " +
        "WHERE id = $11";

    private static readonly SQL_SELECT_BY_ID =
        "SELECT id, description, provider, brand, model, category, store, quantity, " +
        "purchase_price, sale_price, iva, created_at, updated_at " +
        "FROM articles WHERE id = $1 LIMIT 1";

    private static readonly SQL_SELECT_ALL =
        "SELECT id, description, provider, brand, model, category, store, quantity, " +
        "purchase_price, sale_price, iva, created_at, updated_at " +
        "FROM articles ORDER BY description ASC";

    private static readonly SQL_DELETE = "DELETE FROM articles WHERE id = $1";

    private readonly pool: Pool;

    public constructor(pool: Pool) {
        this.pool = pool;
    }

    public async save(article: ArticleModel): Promise<ArticleModel> {
        const dto = ArticlePersistenceMapper.fromModelToDto(article);
        await this.executeSave(dto);
        return this.findByIdOrFail(article.id);
    }

    public async update(article: ArticleModel): Promise<ArticleModel> {
        const dto = ArticlePersistenceMapper.fromModelToDto(article);
        await this.executeUpdate(dto);
        return this.findByIdOrFail(article.id);
    }

    public async getById(articleId: ArticleId): Promise<ArticleModel | null> {
        try {
            const result = await this.pool.query<ArticleEntity>(ArticlePostgreSqlRepository.SQL_SELECT_BY_ID, [articleId.value]);
            return result.rows.length === 0 ? null : ArticlePersistenceMapper.fromEntityToModel(result.rows[0]);
        } catch (error) {
            throw PersistenceException.becauseArticleFindByIdFailed(articleId.value, error);
        }
    }

    public async getAll(): Promise<ArticleModel[]> {
        try {
            const result = await this.pool.query<ArticleEntity>(ArticlePostgreSqlRepository.SQL_SELECT_ALL);
            return ArticlePersistenceMapper.fromEntitiesToModels(result.rows);
        } catch (error) {
            throw PersistenceException.becauseArticleFindAllFailed(error);
        }
    }

    public async delete(articleId: ArticleId): Promise<void> {
        try {
            await this.pool.query(ArticlePostgreSqlRepository.SQL_DELETE, [articleId.value]);
        } catch (error) {
            throw PersistenceException.becauseArticleDeleteFailed(articleId.value, error);
        }
    }

    private async executeSave(dto: ArticlePersistenceDto): Promise<void> {
        try {
            await this.pool.query(ArticlePostgreSqlRepository.SQL_INSERT, [
                dto.id, dto.description, dto.provider, dto.brand, dto.model, dto.category, dto.store,
                dto.quantity, dto.purchasePrice, dto.salePrice, dto.iva
            ]);
        } catch (error) {
            throw PersistenceException.becauseArticleSaveFailed(dto.id, error);
        }
    }

    private async executeUpdate(dto: ArticlePersistenceDto): Promise<void> {
        try {
            await this.pool.query(ArticlePostgreSqlRepository.SQL_UPDATE, [
                dto.description, dto.provider, dto.brand, dto.model, dto.category, dto.store,
                dto.quantity, dto.purchasePrice, dto.salePrice, dto.iva, dto.id
            ]);
        } catch (error) {
            throw PersistenceException.becauseArticleUpdateFailed(dto.id, error);
        }
    }

    private async findByIdOrFail(articleId: ArticleId): Promise<ArticleModel> {
        const article = await this.getById(articleId);
        if (article === null) {
            throw ArticleNotFoundException.becauseIdWasNotFound(articleId.value);
        }
        return article;
    }
}
