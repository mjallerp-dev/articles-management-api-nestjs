import {CanActivate, ExecutionContext, Injectable, UnauthorizedException} from "@nestjs/common";
import {Reflector} from "@nestjs/core";
import {Request} from "express";
import {IS_PUBLIC_KEY} from "../decorator/public.decorator";
import {JwtTokenService} from "../jwt-token.service";
import {JwtPrincipal} from "../jwt-principal";

export interface AuthenticatedRequest extends Request {
    user?: JwtPrincipal;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {

    private static readonly BEARER_PREFIX = "Bearer ";
    private static readonly UNAUTHORIZED_MESSAGE = "Authentication is required or the token is invalid.";

    public constructor(
        private readonly reflector: Reflector,
        private readonly jwtTokenService: JwtTokenService
    ) {}

    public async canActivate(context: ExecutionContext): Promise<boolean> {
        if (this.isPublic(context)) {
            return true;
        }
        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const token = JwtAuthGuard.extractBearerToken(request);
        if (token === null) {
            throw new UnauthorizedException(JwtAuthGuard.UNAUTHORIZED_MESSAGE);
        }
        try {
            request.user = await this.jwtTokenService.parse(token);
            return true;
        } catch {
            throw new UnauthorizedException(JwtAuthGuard.UNAUTHORIZED_MESSAGE);
        }
    }

    private isPublic(context: ExecutionContext): boolean {
        return this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]) === true;
    }

    private static extractBearerToken(request: Request): string | null {
        const authorization = request.headers.authorization;
        if (authorization == null || !authorization.startsWith(JwtAuthGuard.BEARER_PREFIX)) {
            return null;
        }
        const token = authorization.substring(JwtAuthGuard.BEARER_PREFIX.length).trim();
        return token.length === 0 ? null : token;
    }
}
