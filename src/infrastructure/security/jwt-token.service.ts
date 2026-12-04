import {Injectable} from "@nestjs/common";
import {JwtService} from "@nestjs/jwt";
import {JwtPrincipal} from "./jwt-principal";
import {JwtProperties} from "./jwt.properties";
import {UserModel} from "../../domain/model/user.model";
import {UserRole} from "../../domain/enum/user-role.enum";

interface JwtPayload {
    sub: string;
    role: string;
}

@Injectable()
export class JwtTokenService {

    public constructor(
        private readonly jwtService: JwtService,
        private readonly properties: JwtProperties
    ) {}

    public async generate(user: UserModel): Promise<string> {
        const payload: JwtPayload = {sub: user.id.value, role: user.role};
        return this.jwtService.signAsync(payload);
    }

    public async parse(token: string): Promise<JwtPrincipal> {
        const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
        return new JwtPrincipal(payload.sub, UserRole.fromString(payload.role));
    }

    public expirationSeconds(): number {
        return this.properties.expirationSeconds;
    }
}
