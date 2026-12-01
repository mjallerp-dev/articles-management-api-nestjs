import {InvalidUserNameException} from "../exception/user-name.exception";

export class UserName {

    private static readonly MINIMUM_LENGTH = 3;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("UserName cannot be null");
        }
        const normalizedValue = value.trim();
        UserName.validateNotEmpty(normalizedValue);
        UserName.validateMinimumLength(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidUserNameException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < UserName.MINIMUM_LENGTH) {
            throw InvalidUserNameException.becauseLengthIsTooShort(UserName.MINIMUM_LENGTH);
        }
    }

    public equals(other: UserName): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}
