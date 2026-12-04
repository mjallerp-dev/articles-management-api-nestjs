import {INestApplication, Provider, Type, ValidationPipe} from "@nestjs/common";
import {APP_FILTER, APP_GUARD, APP_PIPE} from "@nestjs/core";
import {JwtService} from "@nestjs/jwt";
import {Test} from "@nestjs/testing";
import {JwtTokenService} from "../../src/infrastructure/security/jwt-token.service";
import {JwtProperties} from "../../src/infrastructure/security/jwt.properties";
import {JwtAuthGuard} from "../../src/infrastructure/security/guard/jwt-auth.guard";
import {RolesGuard} from "../../src/infrastructure/security/guard/roles.guard";
import {GlobalExceptionFilter} from "../../src/infrastructure/entrypoint/rest/v1/advice/global-exception.filter";
import {UserRole} from "../../src/domain/enum/user-role.enum";

/**
 * Starts only the web layer (controllers, guards, pipe and filter) with fake use cases,
 * like @WebMvcTest in Spring. No database and no environment variables are needed.
 */
export class WebAppFixture {

    private static readonly SECRET = Buffer.alloc(32, 7);
    private static readonly EXPIRATION_SECONDS = 900;

    private constructor() {}

    public static async start(controllers: Type[], providers: Provider[]): Promise<INestApplication> {
        const moduleRef = await Test.createTestingModule({
            controllers,
            providers: [
                ...providers,
                {provide: JwtService, useValue: WebAppFixture.jwtService()},
                {provide: JwtProperties, useValue: new JwtProperties(WebAppFixture.SECRET, WebAppFixture.EXPIRATION_SECONDS)},
                JwtTokenService,
                {provide: APP_GUARD, useClass: JwtAuthGuard},
                {provide: APP_GUARD, useClass: RolesGuard},
                {provide: APP_PIPE, useValue: new ValidationPipe({whitelist: true, transform: true})},
                {provide: APP_FILTER, useClass: GlobalExceptionFilter}
            ]
        }).compile();
        const app = moduleRef.createNestApplication({logger: false});
        await app.init();
        return app;
    }

    public static async bearer(role: UserRole): Promise<string> {
        return "Bearer " + await WebAppFixture.jwtService().signAsync({sub: "test-" + role, role});
    }

    private static jwtService(): JwtService {
        return new JwtService({
            secret: WebAppFixture.SECRET,
            signOptions: {algorithm: "HS256", expiresIn: WebAppFixture.EXPIRATION_SECONDS},
            verifyOptions: {algorithms: ["HS256"]}
        });
    }
}
