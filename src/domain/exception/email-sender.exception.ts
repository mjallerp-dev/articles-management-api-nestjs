import {DomainException} from "./domain.exception";

export class EmailSenderException extends DomainException {

    private static readonly DEFAULT_MESSAGE = "The email notification could not be sent.";
    private static readonly MESSAGE_WITH_DETAIL = "Could not send the email to '%s'. SMTP error: %s";

    private constructor(message: string, cause?: unknown) {
        super(message, cause);
    }

    public static becauseSmtpFailed(destinationEmail: string, smtpError: string): EmailSenderException {
        const values = [destinationEmail, smtpError];
        return new EmailSenderException(
            EmailSenderException.MESSAGE_WITH_DETAIL.replace(/%s/g, () => values.shift() ?? "")
        );
    }

    public static becauseSendFailed(cause: unknown): EmailSenderException {
        return new EmailSenderException(EmailSenderException.DEFAULT_MESSAGE, cause);
    }
}
