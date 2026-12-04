import {Reflector} from "@nestjs/core";
import {IS_PUBLIC_KEY, Public} from "../../../src/infrastructure/security/decorator/public.decorator";
import {Roles, ROLES_KEY} from "../../../src/infrastructure/security/decorator/roles.decorator";
import {UserRole} from "../../../src/domain/enum/user-role.enum";

describe("Security decorators", () => {

    class SampleController {
        @Public()
        public open(this: void): void {}

        @Roles(UserRole.ADMIN, UserRole.REVIEWER)
        public restricted(this: void): void {}
    }

    const reflector = new Reflector();

    it("should mark a route as public", () => {
        expect(reflector.get(IS_PUBLIC_KEY, SampleController.prototype.open)).toBe(true);
        expect(reflector.get(IS_PUBLIC_KEY, SampleController.prototype.restricted)).toBeUndefined();
    });

    it("should store the required roles", () => {
        expect(reflector.get(ROLES_KEY, SampleController.prototype.restricted)).toEqual([UserRole.ADMIN, UserRole.REVIEWER]);
        expect(reflector.get(ROLES_KEY, SampleController.prototype.open)).toBeUndefined();
    });
});
