import {Logger, Module, OnApplicationShutdown} from "@nestjs/common";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {Pool} from "pg";
import {DatabaseConfig} from "../adapter/persistence/config/database.config";

@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: Pool,
            useFactory: (config: ConfigService): Pool => DatabaseModule.createPool(config),
            inject: [ConfigService]
        }
    ],
    exports: [Pool]
})
export class DatabaseModule implements OnApplicationShutdown {

    private static readonly ENV_DB_HOST = "DB_HOST";
    private static readonly ENV_DB_PORT = "DB_PORT";
    private static readonly ENV_DB_NAME = "DB_NAME";
    private static readonly ENV_DB_USERNAME = "DB_USERNAME";
    private static readonly ENV_DB_PASSWORD = "DB_PASSWORD";
    private static readonly ENV_DB_SSL_MODE = "DB_SSL_MODE";

    private static readonly DEFAULT_PORT = 5432;
    private static readonly DEFAULT_SSL_MODE = "disable";

    private static readonly MAXIMUM_POOL_SIZE = 10;
    private static readonly MINIMUM_IDLE = 2;
    private static readonly CONNECTION_TIMEOUT_MILLIS = 30_000;

    private static readonly LOG_POOL_INIT = "Database pool initialized. host=%s port=%s";

    private static readonly logger = new Logger(DatabaseModule.name);

    private readonly pool: Pool;

    public constructor(pool: Pool) {
        this.pool = pool;
    }

    public async onApplicationShutdown(): Promise<void> {
        await this.pool.end();
    }

    private static createPool(config: ConfigService): Pool {
        const databaseConfig = DatabaseModule.readDatabaseConfig(config);
        const pool = new Pool({
            ...databaseConfig.toPoolConfig(),
            max: DatabaseModule.MAXIMUM_POOL_SIZE,
            min: DatabaseModule.MINIMUM_IDLE,
            connectionTimeoutMillis: DatabaseModule.CONNECTION_TIMEOUT_MILLIS
        });
        DatabaseModule.logger.log(
            DatabaseModule.LOG_POOL_INIT
                .replace("%s", databaseConfig.host)
                .replace("%s", String(databaseConfig.port))
        );
        return pool;
    }

    private static readDatabaseConfig(config: ConfigService): DatabaseConfig {
        return new DatabaseConfig(
            config.getOrThrow<string>(DatabaseModule.ENV_DB_HOST),
            Number(config.get<string>(DatabaseModule.ENV_DB_PORT) ?? DatabaseModule.DEFAULT_PORT),
            config.getOrThrow<string>(DatabaseModule.ENV_DB_NAME),
            config.getOrThrow<string>(DatabaseModule.ENV_DB_USERNAME),
            config.get<string>(DatabaseModule.ENV_DB_PASSWORD) ?? "",
            config.get<string>(DatabaseModule.ENV_DB_SSL_MODE) ?? DatabaseModule.DEFAULT_SSL_MODE
        );
    }
}
