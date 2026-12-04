import {Pool} from "pg";
import {ArticlePostgreSqlRepository} from "../../../../../src/infrastructure/adapter/persistence/repository/article-postgresql.repository";
import {PersistenceException} from "../../../../../src/infrastructure/adapter/persistence/exception/persistence.exception";
import {ArticleNotFoundException} from "../../../../../src/domain/exception/article-not-found.exception";
import {ArticleId} from "../../../../../src/domain/value-object/article-id";
import {ArticleFixture} from "../../../../fixtures/article.fixture";
import {EntityFixture} from "../../../../fixtures/entity.fixture";

describe("ArticlePostgreSqlRepository", () => {

    const article = ArticleFixture.anArticle();
    const databaseError = new Error("database down");

    let query: jest.Mock;
    let repository: ArticlePostgreSqlRepository;

    beforeEach(() => {
        query = jest.fn();
        repository = new ArticlePostgreSqlRepository({query} as unknown as Pool);
    });

    const rows = (...entities: unknown[]): {rows: unknown[]} => ({rows: entities});

    describe("save", () => {

        it("should insert the article with parameters and return it as stored", async () => {
            query.mockResolvedValueOnce(rows()).mockResolvedValueOnce(rows(EntityFixture.anArticleEntity()));

            const result = await repository.save(article);

            const [sql, parameters] = query.mock.calls[0];
            expect(sql).toMatch(/^INSERT INTO articles .* VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9, \$10, \$11, NOW\(\), NOW\(\)\)$/);
            expect(parameters).toEqual(["ART-0001", "Laptop 14 inches", "Tech Supplies", "Lenovo", "IdeaPad 3", "electronica", "Main Store", 10, 1500.5, 1999.99, 19]);
            expect(query.mock.calls[1][1]).toEqual(["ART-0001"]);
            expect(result).toEqual(article);
        });

        it("should wrap a database error", async () => {
            query.mockRejectedValue(databaseError);

            const error = await repository.save(article).catch((caught: unknown) => caught);

            expect(error).toBeInstanceOf(PersistenceException);
            expect((error as Error).message).toBe("Failed to save article with ID: 'ART-0001'.");
            expect((error as Error).cause).toBe(databaseError);
        });

        it("should fail with 'not found' when the row cannot be read back", async () => {
            query.mockResolvedValue(rows());

            await expect(repository.save(article)).rejects.toBeInstanceOf(ArticleNotFoundException);
        });
    });

    describe("update", () => {

        it("should update the article with the id as the last parameter", async () => {
            query.mockResolvedValueOnce(rows()).mockResolvedValueOnce(rows(EntityFixture.anArticleEntity()));

            await expect(repository.update(article)).resolves.toEqual(article);

            const [sql, parameters] = query.mock.calls[0];
            expect(sql).toMatch(/^UPDATE articles SET .* WHERE id = \$11$/);
            expect(parameters).toEqual(["Laptop 14 inches", "Tech Supplies", "Lenovo", "IdeaPad 3", "electronica", "Main Store", 10, 1500.5, 1999.99, 19, "ART-0001"]);
        });

        it("should wrap a database error", async () => {
            query.mockRejectedValue(databaseError);

            await expect(repository.update(article)).rejects.toThrow("Failed to update article with ID: 'ART-0001'.");
        });
    });

    describe("getById", () => {

        it("should return the article when the row exists", async () => {
            query.mockResolvedValue(rows(EntityFixture.anArticleEntity()));

            await expect(repository.getById(new ArticleId("ART-0001"))).resolves.toEqual(article);
            expect(query).toHaveBeenCalledWith(expect.stringContaining("WHERE id = $1 LIMIT 1"), ["ART-0001"]);
        });

        it("should return null when there is no row", async () => {
            query.mockResolvedValue(rows());

            await expect(repository.getById(new ArticleId("ART-9"))).resolves.toBeNull();
        });

        it("should wrap a database error", async () => {
            query.mockRejectedValue(databaseError);

            await expect(repository.getById(new ArticleId("ART-9"))).rejects.toThrow("Failed to find article with ID: 'ART-9'.");
        });
    });

    describe("getAll", () => {

        it("should return every article ordered by description", async () => {
            query.mockResolvedValue(rows(EntityFixture.anArticleEntity(), EntityFixture.anArticleEntity({id: "ART-0002"})));

            const result = await repository.getAll();

            expect(query).toHaveBeenCalledWith(expect.stringMatching(/ORDER BY description ASC$/));
            expect(result).toHaveLength(2);
        });

        it("should wrap a database error", async () => {
            query.mockRejectedValue(databaseError);

            await expect(repository.getAll()).rejects.toThrow("Failed to retrieve all articles.");
        });
    });

    describe("delete", () => {

        it("should delete by id", async () => {
            query.mockResolvedValue(rows());

            await repository.delete(new ArticleId("ART-0001"));

            expect(query).toHaveBeenCalledWith("DELETE FROM articles WHERE id = $1", ["ART-0001"]);
        });

        it("should wrap a database error", async () => {
            query.mockRejectedValue(databaseError);

            await expect(repository.delete(new ArticleId("ART-0001"))).rejects.toThrow("Failed to delete article with ID: 'ART-0001'.");
        });
    });
});
