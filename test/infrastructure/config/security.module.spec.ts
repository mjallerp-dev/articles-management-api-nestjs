import {SecurityModule} from "../../../src/infrastructure/config/security.module";
import {configStub} from "../../fixtures/config.fixture";

describe("SecurityModule", () => {

    const validSecret = Buffer.alloc(32, 7).toString("base64");

    it("should decode the Base64 secret and use 900 seconds by default", () => {
        const properties = SecurityModule["readJwtProperties"](configStub({JWT_SECRET: ` ${validSecret} `}));

        expect(properties.secret).toEqual(Buffer.alloc(32, 7));
        expect(properties.expirationSeconds).toBe(900);
    });

    it("should read the expiration", () => {
        const properties = SecurityModule["readJwtProperties"](configStub({JWT_SECRET: validSecret, JWT_EXPIRATION_SECONDS: "3600"}));

        expect(properties.expirationSeconds).toBe(3600);
    });

    it("should configure HS256 for signing and verifying", () => {
        const options = SecurityModule["createJwtOptions"](configStub({JWT_SECRET: validSecret}));

        expect(options.secret).toEqual(Buffer.alloc(32, 7));
        expect(options.signOptions).toEqual({algorithm: "HS256", expiresIn: 900});
        expect(options.verifyOptions).toEqual({algorithms: ["HS256"]});
    });

    it.each([
        [{}, "The environment variable JWT_SECRET is required."],
        [{JWT_SECRET: "   "}, "The environment variable JWT_SECRET is required."],
        [{JWT_SECRET: Buffer.alloc(31).toString("base64")}, "JWT_SECRET must be Base64 and decode to at least 32 bytes."],
        [{JWT_SECRET: validSecret, JWT_EXPIRATION_SECONDS: "0"}, "JWT_EXPIRATION_SECONDS must be a positive integer."],
        [{JWT_SECRET: validSecret, JWT_EXPIRATION_SECONDS: "1.5"}, "JWT_EXPIRATION_SECONDS must be a positive integer."],
        [{JWT_SECRET: validSecret, JWT_EXPIRATION_SECONDS: "abc"}, "JWT_EXPIRATION_SECONDS must be a positive integer."]
    ])("should fail on an invalid configuration %#", (values, message) => {
        expect(() => SecurityModule["readJwtProperties"](configStub(values))).toThrow(message);
    });
});
