import {DatabaseConfig} from "../../../../../src/infrastructure/adapter/persistence/config/database.config";

describe("DatabaseConfig", () => {

    const config = (sslMode: string): DatabaseConfig => new DatabaseConfig("db.example.com", 5432, "articles", "app", "test-password", sslMode);

    it("should build the pool configuration", () => {
        expect(config("disable").toPoolConfig()).toEqual({
            host: "db.example.com",
            port: 5432,
            database: "articles",
            user: "app",
            password: "test-password",
            ssl: false
        });
    });

    it.each([
        ["require", {rejectUnauthorized: false}],
        ["REQUIRE", {rejectUnauthorized: false}],
        ["verify-full", {rejectUnauthorized: true}],
        ["disable", false],
        ["", false]
    ])("should map the SSL mode %j", (sslMode, expected) => {
        expect(config(sslMode).toPoolConfig().ssl).toEqual(expected);
    });
});
