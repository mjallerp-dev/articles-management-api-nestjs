import {Module} from "@nestjs/common";
import {APP_GUARD} from "@nestjs/core";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {JwtModule, JwtModuleOptions} from "@nestjs/jwt";
import {JwtProperties} from "../security/jwt.properties";
import {JwtTokenService} from "../security/jwt-token.service";
import {JwtAuthGuard} from "../security/guard/jwt-auth.guard";
import {RolesGuard} from "../security/guard/roles.guard";

@Module({
    imports: [
        ConfigModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService): JwtModuleOptions => SecurityModule.createJwtOptions(config)
        })
    ],
    providers: [
        {
            provide: JwtProperties,
            useFactory: (config: ConfigService): JwtProperties => SecurityModule.readJwtProperties(config),
            inject: [ConfigService]
        },
        JwtTokenService,
        {provide: APP_GUARD, useClass: JwtAuthGuard},
        {provide: APP_GUARD, useClass: RolesGuard}
    ],
    exports: [JwtTokenService]
})
export class SecurityModule {

    private static readonly ENV_JWT_SECRET = "JWT_SECRET";
    private static readonly ENV_JWT_EXPIRATION_SECONDS = "JWT_EXPIRATION_SECONDS";

    private static readonly DEFAULT_EXPIRATION_SECONDS = 900;
    private static readonly MINIMUM_SECRET_BYTES = 32;
    private static readonly ALGORITHM = "HS256";

    private static readonly MISSING_SECRET = "The environment variable JWT_SECRET is required.";
    private static readonly WEAK_SECRET = "JWT_SECRET must be Base64 and decode to at least 32 bytes.";
    private static readonly INVALID_EXPIRATION = "JWT_EXPIRATION_SECONDS must be a positive integer.";

    private static createJwtOptions(config: ConfigService): JwtModuleOptions {
        const properties = SecurityModule.readJwtProperties(config);
        return {
            secret: properties.secret,
            signOptions: {algorithm: SecurityModule.ALGORITHM, expiresIn: properties.expirationSeconds},
            verifyOptions: {algorithms: [SecurityModule.ALGORITHM]}
        };
    }

    private static readJwtProperties(config: ConfigService): JwtProperties {
        const encodedSecret = config.get<string>(SecurityModule.ENV_JWT_SECRET);
        if (encodedSecret == null || encodedSecret.trim().length === 0) {
            throw new Error(SecurityModule.MISSING_SECRET);
        }
        const secret = Buffer.from(encodedSecret.trim(), "base64");
        if (secret.length < SecurityModule.MINIMUM_SECRET_BYTES) {
            throw new Error(SecurityModule.WEAK_SECRET);
        }
        const expirationSeconds = Number(config.get<string>(SecurityModule.ENV_JWT_EXPIRATION_SECONDS) || SecurityModule.DEFAULT_EXPIRATION_SECONDS);
        if (!Number.isInteger(expirationSeconds) || expirationSeconds <= 0) {
            throw new Error(SecurityModule.INVALID_EXPIRATION);
        }
        return new JwtProperties(secret, expirationSeconds);
    }
}
