import {Logger} from "@nestjs/common";
import {createTransport} from "nodemailer";
import {SmtpEmailSenderAdapter} from "../../../../../src/infrastructure/adapter/email/smtp/smtp-email-sender.adapter";
import {SmtpConfig} from "../../../../../src/infrastructure/adapter/email/smtp/config/smtp.config";
import {EmailDestinationModel} from "../../../../../src/domain/model/email-destination.model";
import {EmailSenderException} from "../../../../../src/domain/exception/email-sender.exception";

jest.mock("nodemailer", () => ({createTransport: jest.fn()}));

describe("SmtpEmailSenderAdapter", () => {

    const destination = new EmailDestinationModel("ana@example.com", "Ana Torres", "Subject", "<p>Body</p>");
    const createTransportMock = createTransport as jest.Mock;

    let sendMail: jest.Mock;

    beforeAll(() => Logger.overrideLogger(false));

    beforeEach(() => {
        sendMail = jest.fn();
        createTransportMock.mockReset().mockReturnValue({sendMail});
    });

    const config = (port: number): SmtpConfig => new SmtpConfig("smtp.example.com", port, "user", "test-password", "noreply@example.com", "Articles API");

    it.each([
        [587, false],
        [465, true]
    ])("should create the transporter for port %p (secure=%p)", (port, secure) => {
        new SmtpEmailSenderAdapter(config(port));

        expect(createTransportMock).toHaveBeenCalledWith({
            host: "smtp.example.com",
            port,
            secure,
            auth: {user: "user", pass: "test-password"}
        });
    });

    it("should send the email with the sender and the destination", async () => {
        sendMail.mockResolvedValue({messageId: "<id@smtp>"});

        await new SmtpEmailSenderAdapter(config(587)).send(destination);

        expect(sendMail).toHaveBeenCalledWith({
            from: {address: "noreply@example.com", name: "Articles API"},
            to: {address: "ana@example.com", name: "Ana Torres"},
            subject: "Subject",
            html: "<p>Body</p>"
        });
    });

    it.each([
        [new Error("535 authentication failed"), "535 authentication failed"],
        ["connection closed", "connection closed"]
    ])("should fail with EmailSenderException when SMTP fails (%p)", async (smtpError, detail) => {
        sendMail.mockRejectedValue(smtpError);

        const error = await new SmtpEmailSenderAdapter(config(587)).send(destination).catch((caught: unknown) => caught);

        expect(error).toBeInstanceOf(EmailSenderException);
        expect((error as Error).message).toBe(`Could not send the email to 'ana@example.com'. SMTP error: ${detail}`);
    });
});
