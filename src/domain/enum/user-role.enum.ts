import {InvalidUserRoleException} from "../exception/user-role.exception";

export enum UserRole {
    ADMIN = "ADMIN",
    MEMBER = "MEMBER",
    REVIEWER = "REVIEWER",
}

export namespace UserRole {

    export function fromString(value: string): UserRole {
        const normalizedValue = value?.toUpperCase();
        for (const role of Object.values(UserRole)) {
            if (role === normalizedValue) {
                return role;
            }
        }
        throw InvalidUserRoleException.becauseValueIsInvalid(value);
    }
}
