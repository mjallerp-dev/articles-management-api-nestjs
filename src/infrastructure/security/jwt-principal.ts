import {UserRole} from "../../domain/enum/user-role.enum";

export class JwtPrincipal {

    public constructor(
        public readonly userId: string,
        public readonly role: UserRole
    ) {}
}
