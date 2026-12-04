import {Logger} from "@nestjs/common";
import {createTransport, Transporter} from "nodemailer";
import {EmailSenderPort} from "../../../../application/port/out/email-sender.port";
import {EmailSenderException} from "../../../../domain/exception/email-sender.exception";
import {EmailDestinationModel} from "../../../../domain/model/email-destination.model";
import {SmtpConfig} from "./config/smtp.config";
import {SmtpEmailMapper} from "./mapper/smtp-email.mapper";

export class SmtpEmailSenderAdapter implements EmailSenderPort {

    private static readonly IMPLICIT_TLS_PORT = 465;
    private static readonly LOG_SENT = "Email sent successfully. messageId=%s";

    private static readonly logger = new Logger(SmtpEmailSenderAdapter.name);

    private readonly config: SmtpConfig;
    private readonly transporter: Transporter;

    public constructor(config: SmtpConfig) {
        this.config = config;
        this.transporter = SmtpEmailSenderAdapter.buildTransporter(config);
    }

    public async send(destination: EmailDestinationModel): Promise<void> {
        const mailOptions = SmtpEmailMapper.fromDestinationToMailOptions(destination, this.config);
        try {
            const info = await this.transporter.sendMail(mailOptions);
            SmtpEmailSenderAdapter.logger.log(SmtpEmailSenderAdapter.LOG_SENT.replace("%s", String(info.messageId)));
        } catch (error) {
            const smtpError = error instanceof Error ? error.message : String(error);
            throw EmailSenderException.becauseSmtpFailed(destination.destinationEmail, smtpError);
        }
    }

    private static buildTransporter(config: SmtpConfig): Transporter {
        return createTransport({
            host: config.host,
            port: config.port,
            secure: config.port === SmtpEmailSenderAdapter.IMPLICIT_TLS_PORT,
            auth: {user: config.username, pass: config.password}
        });
    }
}
