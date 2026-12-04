import {UnauthorizedException} from "@nestjs/common";
import {Reflector} from "@nestjs/core";
import {AuthenticatedRequest, JwtAuthGuard} from "../../../../src/infrastructure/security/guard/jwt-auth.guard";
import {JwtTokenService} from "../../../../src/infrastructure/security/jwt-token.service";
import {JwtPrincipal} from "../../../../src/infrastructure/security/jwt-principal";
import {IS_PUBLIC_KEY} from "../../../../src/infrastructure/security/decorator/public.decorator";
import {UserRole} from "../../../../src/domain/enum/user-role.enum";
import {ExecutionContextFixture} from "../../../fixtures/execution-context.fixture";

describe("JwtAuthGuard", () => {

    const principal = new JwtPrincipal("user-1", UserRole.MEMBER);

    let reflector: jest.Mocked<Pick<Reflector, "getAllAndOverride">>;
    let jwtTokenService: jest.Mocked<Pick<JwtTokenService, "parse">>;
    let guard: JwtAuthGuard;

    beforeEach(() => {
        reflector = {getAllAndOverride: jest.fn().mockReturnValue(undefined)};
        jwtTokenService = {parse: jest.fn().mockResolvedValue(principal)};
        guard = new JwtAuthGuard(reflector as unknown as Reflector, jwtTokenService as unknown as JwtTokenService);
    });

    const requestWith = (authorization?: string): AuthenticatedRequest => ({headers: {authorization}} as unknown as AuthenticatedRequest);

    it("should let a public route pass without a token", async () => {
        reflector.getAllAndOverride.mockReturnValue(true);

        await expect(guard.canActivate(ExecutionContextFixture.withRequest(requestWith()))).resolves.toBe(true);
        expect(reflector.getAllAndOverride).toHaveBeenCalledWith(IS_PUBLIC_KEY, [expect.any(Function), expect.any(Function)]);
        expect(jwtTokenService.parse).not.toHaveBeenCalled();
    });

    it("should attach the principal to the request when the token is valid", async () => {
        const request = requestWith("Bearer  valid-token ");

        await expect(guard.canActivate(ExecutionContextFixture.withRequest(request))).resolves.toBe(true);
        expect(jwtTokenService.parse).toHaveBeenCalledWith("valid-token");
        expect(request.user).toBe(principal);
    });

    it.each([undefined, "", "Basic abc", "bearer abc", "Bearer ", "Bearer    "])("should reject the header %j with 401", async (authorization) => {
        await expect(guard.canActivate(ExecutionContextFixture.withRequest(requestWith(authorization)))).rejects.toBeInstanceOf(UnauthorizedException);
        expect(jwtTokenService.parse).not.toHaveBeenCalled();
    });

    it("should reject an invalid token with 401 and the generic message", async () => {
        jwtTokenService.parse.mockRejectedValue(new Error("jwt expired"));

        await expect(guard.canActivate(ExecutionContextFixture.withRequest(requestWith("Bearer expired"))))
            .rejects.toThrow("Authentication is required or the token is invalid.");
    });
});
