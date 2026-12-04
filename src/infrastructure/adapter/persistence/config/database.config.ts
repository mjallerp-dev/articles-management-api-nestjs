import {PoolConfig} from "pg";

export class DatabaseConfig {

    private static readonly SSL_MODE_REQUIRE = "require";
    private static readonly SSL_MODE_VERIFY_FULL = "verify-full";

    public constructor(
        public readonly host: string,
        public readonly port: number,
        public readonly databaseName: string,
        public readonly username: string,
        public readonly password: string,
        public readonly sslMode: string
    ) {}

    public toPoolConfig(): PoolConfig {
        return {
            host: this.host,
            port: this.port,
            database: this.databaseName,
            user: this.username,
            password: this.password,
            ssl: this.buildSslOptions()
        };
    }

    private buildSslOptions(): PoolConfig["ssl"] {
        switch (this.sslMode.toLowerCase()) {
            case DatabaseConfig.SSL_MODE_VERIFY_FULL:
                return {rejectUnauthorized: true};
            case DatabaseConfig.SSL_MODE_REQUIRE:
                return {rejectUnauthorized: false};
            default:
                return false;
        }
    }
}
