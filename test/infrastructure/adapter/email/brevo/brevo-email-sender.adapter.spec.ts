import {Logger} from "@nestjs/common";
import {BrevoEmailSenderAdapter} from "../../../../../src/infrastructure/adapter/email/brevo/brevo-email-sender.adapter";
import {BrevoConfig} from "../../../../../src/infrastructure/adapter/email/brevo/config/brevo.config";
import {EmailDestinationModel} from "../../../../../src/domain/model/email-destination.model";
import {EmailSenderException} from "../../../../../src/domain/exception/email-sender.exception";

describe("BrevoEmailSenderAdapter", () => {

    const config = new BrevoConfig("test-api-key", "https://api.brevo.test/v3//", "noreply@example.com", "Articles API");
    const destination = new EmailDestinationModel("ana@example.com", "Ana Torres", "Subject", "<p>Body</p>");
    const adapter = new BrevoEmailSenderAdapter(config);

    let fetchSpy: jest.SpyInstance;

    beforeAll(() => Logger.overrideLogger(false));

    beforeEach(() => {
        fetchSpy = jest.spyOn(globalThis, "fetch");
    });

    afterEach(() => fetchSpy.mockRestore());

    it("should post the email to Brevo with the API key", async () => {
        fetchSpy.mockResolvedValue(new Response(JSON.stringify({messageId: "<id@brevo>"}), {status: 201}));

        await adapter.send(destination);

        const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
        expect(url).toBe("https://api.brevo.test/v3/smtp/email");
        expect(init.method).toBe("POST");
        expect(init.headers).toEqual({"api-key": "test-api-key", "content-type": "application/json", "accept": "application/json"});
        expect(init.signal).toBeInstanceOf(AbortSignal);
        expect(JSON.parse(init.body as string)).toEqual({
            sender: {email: "noreply@example.com", name: "Articles API"},
            to: [{email: "ana@example.com", name: "Ana Torres"}],
            subject: "Subject",
            htmlContent: "<p>Body</p>"
        });
    });

    it("should fail with EmailSenderException when Brevo rejects the email", async () => {
        fetchSpy.mockResolvedValue(new Response("{\"message\":\"unauthorized\"}", {status: 401}));

        const error = await adapter.send(destination).catch((caught: unknown) => caught);

        expect(error).toBeInstanceOf(EmailSenderException);
        expect(((error as Error).cause as Error).message).toBe("Brevo responded with HTTP 401");
    });

    it("should fail with EmailSenderException when the request cannot be sent", async () => {
        const networkError = new TypeError("fetch failed");
        fetchSpy.mockRejectedValue(networkError);

        const error = await adapter.send(destination).catch((caught: unknown) => caught);

        expect(error).toBeInstanceOf(EmailSenderException);
        expect((error as Error).cause).toBe(networkError);
    });
});
