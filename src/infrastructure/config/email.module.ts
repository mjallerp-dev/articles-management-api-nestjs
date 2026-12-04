import {Logger, Module} from "@nestjs/common";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {EmailSenderPort} from "../../application/port/out/email-sender.port";
import {BrevoConfig} from "../adapter/email/brevo/config/brevo.config";
import {BrevoEmailSenderAdapter} from "../adapter/email/brevo/brevo-email-sender.adapter";
import {SmtpConfig} from "../adapter/email/smtp/config/smtp.config";
import {SmtpEmailSenderAdapter} from "../adapter/email/smtp/smtp-email-sender.adapter";

@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: EmailSenderPort,
            useFactory: (config: ConfigService): EmailSenderPort => EmailModule.createEmailSender(config),
            inject: [ConfigService]
        }
    ],
    exports: [EmailSenderPort]
})
export class EmailModule {

    private static readonly PROVIDER_SMTP = "smtp";
    private static readonly PROVIDER_BREVO = "brevo";

    private static readonly ENV_EMAIL_PROVIDER = "EMAIL_PROVIDER";
    private static readonly ENV_SMTP_HOST = "SMTP_HOST";
    private static readonly ENV_SMTP_PORT = "SMTP_PORT";
    private static readonly ENV_SMTP_USERNAME = "SMTP_USERNAME";
    private static readonly ENV_SMTP_PASSWORD = "SMTP_PASSWORD";
    private static readonly ENV_FROM_ADDRESS = "SMTP_FROM_ADDRESS";
    private static readonly ENV_FROM_NAME = "SMTP_FROM_NAME";
    private static readonly ENV_BREVO_API_KEY = "BREVO_API_KEY";
    private static readonly ENV_BREVO_BASE_URL = "BREVO_BASE_URL";

    private static readonly DEFAULT_SMTP_HOST = "smtp.gmail.com";
    private static readonly DEFAULT_SMTP_PORT = 587;
    private static readonly DEFAULT_FROM_NAME = "User Management System";
    private static readonly DEFAULT_BREVO_BASE_URL = "https://api.brevo.com/v3";

    private static readonly MISSING_API_KEY = "EMAIL_PROVIDER=brevo requires the environment variable BREVO_API_KEY.";
    private static readonly MISSING_FROM_ADDRESS = "EMAIL_PROVIDER=brevo requires the environment variable SMTP_FROM_ADDRESS.";
    private static readonly UNSUPPORTED_PROVIDER = "Unsupported EMAIL_PROVIDER '%s'. Use 'smtp' or 'brevo'.";
    private static readonly LOG_INIT = "Email delivery configured with provider: %s";

    private static readonly logger = new Logger(EmailModule.name);

    private static createEmailSender(config: ConfigService): EmailSenderPort {
        const provider = (config.get<string>(EmailModule.ENV_EMAIL_PROVIDER) || EmailModule.PROVIDER_SMTP).trim().toLowerCase();
        switch (provider) {
            case EmailModule.PROVIDER_SMTP:
                EmailModule.logger.log(EmailModule.LOG_INIT.replace("%s", provider));
                return new SmtpEmailSenderAdapter(EmailModule.createSmtpConfig(config));
            case EmailModule.PROVIDER_BREVO:
                EmailModule.logger.log(EmailModule.LOG_INIT.replace("%s", provider));
                return new BrevoEmailSenderAdapter(EmailModule.createBrevoConfig(config));
            default:
                throw new Error(EmailModule.UNSUPPORTED_PROVIDER.replace("%s", provider));
        }
    }

    private static createSmtpConfig(config: ConfigService): SmtpConfig {
        return new SmtpConfig(
            config.get<string>(EmailModule.ENV_SMTP_HOST) || EmailModule.DEFAULT_SMTP_HOST,
            Number(config.get<string>(EmailModule.ENV_SMTP_PORT) || EmailModule.DEFAULT_SMTP_PORT),
            config.get<string>(EmailModule.ENV_SMTP_USERNAME) ?? "",
            config.get<string>(EmailModule.ENV_SMTP_PASSWORD) ?? "",
            config.get<string>(EmailModule.ENV_FROM_ADDRESS) ?? "",
            config.get<string>(EmailModule.ENV_FROM_NAME) || EmailModule.DEFAULT_FROM_NAME
        );
    }

    private static createBrevoConfig(config: ConfigService): BrevoConfig {
        return new BrevoConfig(
            EmailModule.requireNotBlank(config.get<string>(EmailModule.ENV_BREVO_API_KEY), EmailModule.MISSING_API_KEY),
            config.get<string>(EmailModule.ENV_BREVO_BASE_URL) || EmailModule.DEFAULT_BREVO_BASE_URL,
            EmailModule.requireNotBlank(config.get<string>(EmailModule.ENV_FROM_ADDRESS), EmailModule.MISSING_FROM_ADDRESS),
            config.get<string>(EmailModule.ENV_FROM_NAME) || EmailModule.DEFAULT_FROM_NAME
        );
    }

    private static requireNotBlank(value: string | undefined, errorMessage: string): string {
        if (value == null || value.trim().length === 0) {
            throw new Error(errorMessage);
        }
        return value.trim();
    }
}
