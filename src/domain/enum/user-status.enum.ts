import {InvalidUserStatusException} from "../exception/user-status.exception";

export enum UserStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    PENDING = "PENDING",
    BLOCKED = "BLOCKED",
}

export namespace UserStatus {

    export function fromString(value: string): UserStatus {
        const normalizedValue = value?.toUpperCase();
        for (const status of Object.values(UserStatus)) {
            if (status === normalizedValue) {
                return status;
            }
        }
        throw InvalidUserStatusException.becauseValueIsInvalid(value);
    }
}
