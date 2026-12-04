import {EmailSenderException} from "../../../src/domain/exception/email-sender.exception";
import {DomainException} from "../../../src/domain/exception/domain.exception";

describe("EmailSenderException", () => {

    it("should include the destination and the SMTP error", () => {
        const exception = EmailSenderException.becauseSmtpFailed("ana@example.com", "550 mailbox unavailable");

        expect(exception).toBeInstanceOf(DomainException);
        expect(exception.name).toBe("EmailSenderException");
        expect(exception.message).toBe("Could not send the email to 'ana@example.com'. SMTP error: 550 mailbox unavailable");
        expect(exception.cause).toBeUndefined();
    });

    it("should not replace %s placeholders that come inside the values", () => {
        const exception = EmailSenderException.becauseSmtpFailed("%s@example.com", "error %s");

        expect(exception.message).toBe("Could not send the email to '%s@example.com'. SMTP error: error %s");
    });

    it("should keep the original cause", () => {
        const cause = new Error("connection refused");

        const exception = EmailSenderException.becauseSendFailed(cause);

        expect(exception.message).toBe("The email notification could not be sent.");
        expect(exception.cause).toBe(cause);
    });
});
