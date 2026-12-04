import {CanActivate, ExecutionContext, ForbiddenException, Injectable} from "@nestjs/common";
import {Reflector} from "@nestjs/core";
import {ROLES_KEY} from "../decorator/roles.decorator";
import {AuthenticatedRequest} from "./jwt-auth.guard";
import {UserRole} from "../../../domain/enum/user-role.enum";

@Injectable()
export class RolesGuard implements CanActivate {

    private static readonly FORBIDDEN_MESSAGE = "You do not have permission to perform this operation.";

    public constructor(private readonly reflector: Reflector) {}

    public canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[] | undefined>(ROLES_KEY, [context.getHandler(), context.getClass()]);
        if (requiredRoles === undefined || requiredRoles.length === 0) {
            return true;
        }
        const principal = context.switchToHttp().getRequest<AuthenticatedRequest>().user;
        if (principal === undefined || !requiredRoles.includes(principal.role)) {
            throw new ForbiddenException(RolesGuard.FORBIDDEN_MESSAGE);
        }
        return true;
    }
}
