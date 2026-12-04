import {Logger} from "@nestjs/common";
import {EmailSenderPort} from "../../../../application/port/out/email-sender.port";
import {EmailSenderException} from "../../../../domain/exception/email-sender.exception";
import {EmailDestinationModel} from "../../../../domain/model/email-destination.model";
import {BrevoConfig} from "./config/brevo.config";
import {BrevoSendEmailResponse} from "./dto/response/brevo-send-email.response";
import {BrevoEmailMapper} from "./mapper/brevo-email.mapper";

export class BrevoEmailSenderAdapter implements EmailSenderPort {

    private static readonly SEND_EMAIL_PATH = "/smtp/email";
    private static readonly API_KEY_HEADER = "api-key";
    private static readonly CONTENT_TYPE_JSON = "application/json";
    private static readonly REQUEST_TIMEOUT_MILLIS = 20_000;

    private static readonly LOG_SENT = "Email sent successfully. messageId=%s";
    private static readonly LOG_REJECTED = "Brevo rejected the email. HTTP %s: %s";
    private static readonly ERROR_REJECTED = "Brevo responded with HTTP %s";

    private static readonly logger = new Logger(BrevoEmailSenderAdapter.name);

    private readonly config: BrevoConfig;

    public constructor(config: BrevoConfig) {
        this.config = config;
    }

    public async send(destination: EmailDestinationModel): Promise<void> {
        const request = BrevoEmailMapper.fromDestinationToRequest(destination, this.config);
        let response: Response;
        try {
            response = await fetch(this.buildSendEmailUrl(), {
                method: "POST",
                headers: {
                    [BrevoEmailSenderAdapter.API_KEY_HEADER]: this.config.apiKey,
                    "content-type": BrevoEmailSenderAdapter.CONTENT_TYPE_JSON,
                    "accept": BrevoEmailSenderAdapter.CONTENT_TYPE_JSON
                },
                body: JSON.stringify(request),
                signal: AbortSignal.timeout(BrevoEmailSenderAdapter.REQUEST_TIMEOUT_MILLIS)
            });
        } catch (error) {
            throw EmailSenderException.becauseSendFailed(error);
        }

        if (!response.ok) {
            const responseBody = await response.text();
            BrevoEmailSenderAdapter.logger.warn(
                BrevoEmailSenderAdapter.LOG_REJECTED.replace("%s", String(response.status)).replace("%s", responseBody)
            );
            throw EmailSenderException.becauseSendFailed(
                new Error(BrevoEmailSenderAdapter.ERROR_REJECTED.replace("%s", String(response.status)))
            );
        }

        const body = (await response.json()) as BrevoSendEmailResponse;
        BrevoEmailSenderAdapter.logger.log(BrevoEmailSenderAdapter.LOG_SENT.replace("%s", body.messageId));
    }

    private buildSendEmailUrl(): string {
        return this.config.baseUrl.replace(/\/+$/, "") + BrevoEmailSenderAdapter.SEND_EMAIL_PATH;
    }
}
