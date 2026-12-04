import {BcryptPasswordHasherAdapter} from "../../../../src/infrastructure/adapter/security/bcrypt-password-hasher.adapter";

describe("BcryptPasswordHasherAdapter", () => {

    const adapter = new BcryptPasswordHasherAdapter();

    it("should produce a bcrypt hash with cost 12 that matches the original text", async () => {
        const hashedValue = await adapter.hash("Secret123");

        expect(hashedValue).toMatch(/^\$2[aby]\$12\$/);
        expect(hashedValue).not.toContain("Secret123");
        await expect(adapter.matches("Secret123", hashedValue)).resolves.toBe(true);
        await expect(adapter.matches("Secret124", hashedValue)).resolves.toBe(false);
    });

    it("should produce a different hash each time", async () => {
        const [first, second] = await Promise.all([adapter.hash("Secret123"), adapter.hash("Secret123")]);

        expect(first).not.toBe(second);
    });

    it("should accept the $2a$ hashes created by the Java project", async () => {
        const javaHash = await adapter.hash("Secret123").then((value) => value.replace(/^\$2[by]\$/, "$2a$"));

        await expect(adapter.matches("Secret123", javaHash)).resolves.toBe(true);
    });
});
