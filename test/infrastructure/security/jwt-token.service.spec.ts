import {JwtService} from "@nestjs/jwt";
import {JwtTokenService} from "../../../src/infrastructure/security/jwt-token.service";
import {JwtProperties} from "../../../src/infrastructure/security/jwt.properties";
import {JwtPrincipal} from "../../../src/infrastructure/security/jwt-principal";
import {UserRole} from "../../../src/domain/enum/user-role.enum";
import {InvalidUserRoleException} from "../../../src/domain/exception/user-role.exception";
import {UserFixture} from "../../fixtures/user.fixture";

describe("JwtTokenService", () => {

    const secret = Buffer.alloc(32, 7);
    const jwtService = new JwtService({secret, signOptions: {algorithm: "HS256", expiresIn: 900}, verifyOptions: {algorithms: ["HS256"]}});
    const service = new JwtTokenService(jwtService, new JwtProperties(secret, 900));

    it("should put only the user id and the role in the token", async () => {
        const token = await service.generate(UserFixture.anActiveUser(UserRole.ADMIN));

        const payload = jwtService.decode<Record<string, unknown>>(token);
        expect(payload).toEqual({sub: UserFixture.ID, role: "ADMIN", iat: expect.any(Number), exp: expect.any(Number)});
        expect((payload.exp as number) - (payload.iat as number)).toBe(900);
        expect(token).not.toContain(UserFixture.EMAIL);
    });

    it("should read back the principal from a valid token", async () => {
        const token = await service.generate(UserFixture.anActiveUser(UserRole.REVIEWER));

        await expect(service.parse(token)).resolves.toEqual(new JwtPrincipal(UserFixture.ID, UserRole.REVIEWER));
    });

    it("should reject a token signed with another secret", async () => {
        const foreignToken = await new JwtService({secret: Buffer.alloc(32, 9)}).signAsync({sub: "user-1", role: "ADMIN"});

        await expect(service.parse(foreignToken)).rejects.toThrow("invalid signature");
    });

    it("should reject an expired token", async () => {
        const expiredToken = await jwtService.signAsync({sub: "user-1", role: "ADMIN"}, {expiresIn: -10});

        await expect(service.parse(expiredToken)).rejects.toThrow("jwt expired");
    });

    it("should reject a token with an unknown role", async () => {
        const token = await jwtService.signAsync({sub: "user-1", role: "OWNER"});

        await expect(service.parse(token)).rejects.toBeInstanceOf(InvalidUserRoleException);
    });

    it("should expose the expiration", () => {
        expect(service.expirationSeconds()).toBe(900);
    });
});
