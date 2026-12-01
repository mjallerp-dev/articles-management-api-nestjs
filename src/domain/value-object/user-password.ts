import {InvalidUserPasswordException} from "../exception/user-password.exception";

export class UserPassword {

    private static readonly MINIMUM_LENGTH = 8;
    private static readonly MASK = "********";
    public readonly value: string;

    private constructor(hash: string) {
        this.value = hash;
    }

    public static fromHash(hash: string): UserPassword {
        if (hash == null) {
            throw new TypeError("Password hash cannot be null");
        }
        return new UserPassword(hash);
    }

    public static validatePlainText(plainText: string): string {
        if (plainText == null) {
            throw new TypeError("Password cannot be null");
        }
        const normalizedValue = plainText.trim();
        UserPassword.validateNotEmpty(normalizedValue);
        UserPassword.validateMinimumLength(normalizedValue);
        return normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidUserPasswordException.becauseValueIsEmpty();
        }
    }

    private static validateMinimumLength(normalizedValue: string): void {
        if (normalizedValue.length < UserPassword.MINIMUM_LENGTH) {
            throw InvalidUserPasswordException.becauseLengthIsTooShort(UserPassword.MINIMUM_LENGTH);
        }
    }

    public equals(other: UserPassword): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return UserPassword.MASK;
    }
}
