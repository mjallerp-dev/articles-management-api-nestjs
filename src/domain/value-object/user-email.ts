import {InvalidUserEmailException} from "../exception/user-email.exception";

export class UserEmail {

    private static readonly EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    public readonly value: string;

    public constructor(value: string) {
        if (value == null) {
            throw new TypeError("UserEmail cannot be null");
        }
        const normalizedValue = value.trim().toLowerCase();
        UserEmail.validateNotEmpty(normalizedValue);
        UserEmail.validateFormat(normalizedValue);
        this.value = normalizedValue;
    }

    private static validateNotEmpty(normalizedValue: string): void {
        if (normalizedValue.length === 0) {
            throw InvalidUserEmailException.becauseValueIsEmpty();
        }
    }

    private static validateFormat(normalizedValue: string): void {
        if (!UserEmail.EMAIL_REGEX.test(normalizedValue)) {
            throw InvalidUserEmailException.becauseFormatIsInvalid(normalizedValue);
        }
    }

    public equals(other: UserEmail): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return this.value;
    }
}