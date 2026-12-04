import {Pool} from "pg";
import {UserPostgreSqlRepository} from "../../../../../src/infrastructure/adapter/persistence/repository/user-postgresql.repository";
import {PersistenceException} from "../../../../../src/infrastructure/adapter/persistence/exception/persistence.exception";
import {UserNotFoundException} from "../../../../../src/domain/exception/user-not-found.exception";
import {UserId} from "../../../../../src/domain/value-object/user-id";
import {UserEmail} from "../../../../../src/domain/value-object/user-email";
import {UserFixture} from "../../../../fixtures/user.fixture";
import {EntityFixture} from "../../../../fixtures/entity.fixture";

describe("UserPostgreSqlRepository", () => {

    const user = UserFixture.anActiveUser();
    const databaseError = new Error("database down");

    let query: jest.Mock;
    let repository: UserPostgreSqlRepository;

    beforeEach(() => {
        query = jest.fn();
        repository = new UserPostgreSqlRepository({query} as unknown as Pool);
    });

    const rows = (...entities: unknown[]): {rows: unknown[]} => ({rows: entities});

    it("should insert the user with parameters and return it as stored", async () => {
        query.mockResolvedValueOnce(rows()).mockResolvedValueOnce(rows(EntityFixture.aUserEntity()));

        await expect(repository.save(user)).resolves.toEqual(user);

        const [sql, parameters] = query.mock.calls[0];
        expect(sql).toMatch(/^INSERT INTO users .* VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, NOW\(\), NOW\(\)\)$/);
        expect(parameters).toEqual([UserFixture.ID, UserFixture.NAME, UserFixture.EMAIL, UserFixture.PASSWORD_HASH, "MEMBER", "ACTIVE"]);
    });

    it("should update the user with the id as the last parameter", async () => {
        query.mockResolvedValueOnce(rows()).mockResolvedValueOnce(rows(EntityFixture.aUserEntity()));

        await expect(repository.update(user)).resolves.toEqual(user);

        const [sql, parameters] = query.mock.calls[0];
        expect(sql).toMatch(/^UPDATE users SET .* WHERE id = \$6$/);
        expect(parameters).toEqual([UserFixture.NAME, UserFixture.EMAIL, UserFixture.PASSWORD_HASH, "MEMBER", "ACTIVE", UserFixture.ID]);
    });

    it("should fail with 'not found' when the saved row cannot be read back", async () => {
        query.mockResolvedValue(rows());

        await expect(repository.update(user)).rejects.toBeInstanceOf(UserNotFoundException);
    });

    it("should find by id and by email", async () => {
        query.mockResolvedValue(rows(EntityFixture.aUserEntity()));

        await expect(repository.getById(new UserId(UserFixture.ID))).resolves.toEqual(user);
        await expect(repository.getByEmail(new UserEmail(UserFixture.EMAIL))).resolves.toEqual(user);
        expect(query).toHaveBeenNthCalledWith(1, expect.stringContaining("WHERE id = $1"), [UserFixture.ID]);
        expect(query).toHaveBeenNthCalledWith(2, expect.stringContaining("WHERE email = $1"), [UserFixture.EMAIL]);
    });

    it("should return null when there is no row", async () => {
        query.mockResolvedValue(rows());

        await expect(repository.getById(new UserId("user-9"))).resolves.toBeNull();
        await expect(repository.getByEmail(new UserEmail("nobody@example.com"))).resolves.toBeNull();
    });

    it("should return every user ordered by name", async () => {
        query.mockResolvedValue(rows(EntityFixture.aUserEntity(), EntityFixture.aUserEntity({id: "user-2"})));

        await expect(repository.getAll()).resolves.toHaveLength(2);
        expect(query).toHaveBeenCalledWith(expect.stringMatching(/ORDER BY name ASC$/));
    });

    it("should delete by id", async () => {
        query.mockResolvedValue(rows());

        await repository.delete(new UserId(UserFixture.ID));

        expect(query).toHaveBeenCalledWith("DELETE FROM users WHERE id = $1", [UserFixture.ID]);
    });

    it.each([
        ["save", (r: UserPostgreSqlRepository) => r.save(user), "Failed to save user with ID: 'user-1'."],
        ["update", (r: UserPostgreSqlRepository) => r.update(user), "Failed to update user with ID: 'user-1'."],
        ["getById", (r: UserPostgreSqlRepository) => r.getById(new UserId("user-1")), "Failed to find user with ID: 'user-1'."],
        ["getByEmail", (r: UserPostgreSqlRepository) => r.getByEmail(new UserEmail(UserFixture.EMAIL)), "Failed to find user with email: 'ana@example.com'."],
        ["getAll", (r: UserPostgreSqlRepository) => r.getAll(), "Failed to retrieve all users."],
        ["delete", (r: UserPostgreSqlRepository) => r.delete(new UserId("user-1")), "Failed to delete user with ID: 'user-1'."]
    ])("should wrap a database error in %s", async (_name, action, message) => {
        query.mockRejectedValue(databaseError);

        const error = await action(repository).catch((caught: unknown) => caught);

        expect(error).toBeInstanceOf(PersistenceException);
        expect((error as Error).message).toBe(message);
        expect((error as Error).cause).toBe(databaseError);
    });
});
