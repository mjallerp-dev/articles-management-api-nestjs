import {ConfigService} from "@nestjs/config";

export const configStub = (values: Record<string, string | undefined>): ConfigService => ({
    get: (key: string) => values[key],
    getOrThrow: (key: string) => {
        const value = values[key];
        if (value === undefined) {
            throw new TypeError(`Configuration key "${key}" does not exist`);
        }
        return value;
    }
}) as unknown as ConfigService;
