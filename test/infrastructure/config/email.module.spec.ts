import {Logger} from "@nestjs/common";
import {EmailModule} from "../../../src/infrastructure/config/email.module";
import {SmtpEmailSenderAdapter} from "../../../src/infrastructure/adapter/email/smtp/smtp-email-sender.adapter";
import {BrevoEmailSenderAdapter} from "../../../src/infrastructure/adapter/email/brevo/brevo-email-sender.adapter";
import {configStub} from "../../fixtures/config.fixture";

describe("EmailModule", () => {

    const createEmailSender = (values: Record<string, string | undefined>) => EmailModule["createEmailSender"](configStub(values));

    beforeAll(() => Logger.overrideLogger(false));

    it.each([undefined, "", "smtp", " SMTP "])("should use SMTP when EMAIL_PROVIDER is %j", (provider) => {
        const sender = createEmailSender({EMAIL_PROVIDER: provider});

        expect(sender).toBeInstanceOf(SmtpEmailSenderAdapter);
    });

    it("should apply the SMTP defaults", () => {
        const sender = createEmailSender({}) as SmtpEmailSenderAdapter;

        expect(sender["config"]).toEqual({
            host: "smtp.gmail.com",
            port: 587,
            username: "",
            password: "",
            fromAddress: "",
            fromName: "User Management System"
        });
    });

    it("should read the SMTP values", () => {
        const sender = createEmailSender({
            SMTP_HOST: "smtp.example.com", SMTP_PORT: "465", SMTP_USERNAME: "user", SMTP_PASSWORD: "test-password",
            SMTP_FROM_ADDRESS: "noreply@example.com", SMTP_FROM_NAME: "Articles API"
        }) as SmtpEmailSenderAdapter;

        expect(sender["config"]).toEqual({
            host: "smtp.example.com", port: 465, username: "user", password: "test-password",
            fromAddress: "noreply@example.com", fromName: "Articles API"
        });
    });

    it("should use Brevo with its defaults", () => {
        const sender = createEmailSender({EMAIL_PROVIDER: "brevo", BREVO_API_KEY: " test-key ", SMTP_FROM_ADDRESS: "noreply@example.com"}) as BrevoEmailSenderAdapter;

        expect(sender).toBeInstanceOf(BrevoEmailSenderAdapter);
        expect(sender["config"]).toEqual({
            apiKey: "test-key", baseUrl: "https://api.brevo.com/v3", fromAddress: "noreply@example.com", fromName: "User Management System"
        });
    });

    it.each([
        [{EMAIL_PROVIDER: "brevo", SMTP_FROM_ADDRESS: "noreply@example.com"}, "requires the environment variable BREVO_API_KEY"],
        [{EMAIL_PROVIDER: "brevo", BREVO_API_KEY: "  ", SMTP_FROM_ADDRESS: "noreply@example.com"}, "requires the environment variable BREVO_API_KEY"],
        [{EMAIL_PROVIDER: "brevo", BREVO_API_KEY: "test-key"}, "requires the environment variable SMTP_FROM_ADDRESS"],
        [{EMAIL_PROVIDER: "sendgrid"}, "Unsupported EMAIL_PROVIDER 'sendgrid'. Use 'smtp' or 'brevo'."]
    ])("should fail on an invalid configuration %#", (values, message) => {
        expect(() => createEmailSender(values)).toThrow(message);
    });
});
