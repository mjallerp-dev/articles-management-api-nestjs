import {InvalidUserIdException} from "../exception/user-id.exception";

export class UserId {

    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("UserId cannot be null");
        }
        const normalizedValue = value.trim();
        UserId.validateNotEmpty(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidUserIdException.becauseValueIsEmpty();
        }
    }

    public equals(other: UserId): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
