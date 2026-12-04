import {ForbiddenException} from "@nestjs/common";
import {Reflector} from "@nestjs/core";
import {RolesGuard} from "../../../../src/infrastructure/security/guard/roles.guard";
import {JwtPrincipal} from "../../../../src/infrastructure/security/jwt-principal";
import {ROLES_KEY} from "../../../../src/infrastructure/security/decorator/roles.decorator";
import {UserRole} from "../../../../src/domain/enum/user-role.enum";
import {ExecutionContextFixture} from "../../../fixtures/execution-context.fixture";
import {thrownBy} from "../../../fixtures/error.fixture";

describe("RolesGuard", () => {

    let reflector: jest.Mocked<Pick<Reflector, "getAllAndOverride">>;
    let guard: RolesGuard;

    beforeEach(() => {
        reflector = {getAllAndOverride: jest.fn()};
        guard = new RolesGuard(reflector as unknown as Reflector);
    });

    const contextFor = (role?: UserRole) =>
        ExecutionContextFixture.withRequest({user: role === undefined ? undefined : new JwtPrincipal("user-1", role)});

    it.each([undefined, []])("should allow the request when the route requires no role (%p)", (requiredRoles) => {
        reflector.getAllAndOverride.mockReturnValue(requiredRoles);

        expect(guard.canActivate(contextFor())).toBe(true);
        expect(reflector.getAllAndOverride).toHaveBeenCalledWith(ROLES_KEY, [expect.any(Function), expect.any(Function)]);
    });

    it.each([UserRole.ADMIN, UserRole.REVIEWER])("should allow %s when the role is required", (role) => {
        reflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN, UserRole.REVIEWER]);

        expect(guard.canActivate(contextFor(role))).toBe(true);
    });

    it("should reject a role that is not allowed with 403", () => {
        reflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN]);

        expect(thrownBy(() => guard.canActivate(contextFor(UserRole.MEMBER)))).toBeInstanceOf(ForbiddenException);
        expect(() => guard.canActivate(contextFor(UserRole.MEMBER))).toThrow("You do not have permission to perform this operation.");
    });

    it("should reject a request without a principal with 403", () => {
        reflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN]);

        expect(thrownBy(() => guard.canActivate(contextFor()))).toBeInstanceOf(ForbiddenException);
    });
});
