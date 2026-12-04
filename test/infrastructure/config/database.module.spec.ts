import {Logger} from "@nestjs/common";
import {Pool} from "pg";
import {DatabaseModule} from "../../../src/infrastructure/config/database.module";
import {configStub} from "../../fixtures/config.fixture";

describe("DatabaseModule", () => {

    const requiredValues = {DB_HOST: "db.example.com", DB_NAME: "articles", DB_USERNAME: "app"};

    beforeAll(() => Logger.overrideLogger(false));

    it("should build the configuration with its defaults", () => {
        const databaseConfig = DatabaseModule["readDatabaseConfig"](configStub(requiredValues));

        expect(databaseConfig).toEqual({
            host: "db.example.com", port: 5432, databaseName: "articles", username: "app", password: "", sslMode: "disable"
        });
    });

    it("should read the optional values", () => {
        const databaseConfig = DatabaseModule["readDatabaseConfig"](configStub({
            ...requiredValues, DB_PORT: "6543", DB_PASSWORD: "test-password", DB_SSL_MODE: "require"
        }));

        expect(databaseConfig.port).toBe(6543);
        expect(databaseConfig.password).toBe("test-password");
        expect(databaseConfig.sslMode).toBe("require");
    });

    it.each(["DB_HOST", "DB_NAME", "DB_USERNAME"])("should fail when %s is missing", (key) => {
        const values: Record<string, string | undefined> = {...requiredValues, [key]: undefined};

        expect(() => DatabaseModule["readDatabaseConfig"](configStub(values))).toThrow(key);
    });

    it("should create a pool without connecting and close it on shutdown", async () => {
        const pool = DatabaseModule["createPool"](configStub(requiredValues));

        expect(pool).toBeInstanceOf(Pool);
        expect(pool.options).toMatchObject({host: "db.example.com", port: 5432, max: 10, min: 2, connectionTimeoutMillis: 30000});
        expect(pool.totalCount).toBe(0);

        const endSpy = jest.spyOn(pool, "end");
        await new DatabaseModule(pool).onApplicationShutdown();
        expect(endSpy).toHaveBeenCalledTimes(1);
    });
});
